/**
 * Sol net à tout zoom : la carte peinte (couleurs, côtes, taches, ombres) reste
 * une image basse définition, mais la carte graphique y ajoute le grain de
 * textures carrées sans raccord (herbe, roche, sable, sol de forêt), répétées
 * dans le repère du sol isométrique et lues à pleine définition à chaque image.
 *
 * Les textures viennent de `public/ground/<nom>.png` (images ChatGPT). Sans
 * elles, rien ne change : le sol peint seul est affiché.
 */

import { Geometry, GlProgram, Mesh, Shader, Texture } from "pixi.js";
import type { PaintedMap } from "./paintedMap";

export const DETAIL_KINDS = ["grass", "rock", "sand", "forest"] as const;
export type DetailKind = (typeof DETAIL_KINDS)[number];

export interface DetailSet {
  textures: Record<DetailKind, Texture>;
  /** Couleur moyenne de chaque texture : le grain = texture / moyenne. */
  means: Record<DetailKind, [number, number, number]>;
}

const cache = new Map<string, Promise<DetailSet | null>>();

function loadImage(url: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img.naturalWidth >= 128 ? img : null);
    img.onerror = () => resolve(null);
    img.src = url;
  });
}

function meanColor(img: HTMLImageElement): [number, number, number] {
  const c = document.createElement("canvas");
  c.width = 16;
  c.height = 16;
  const x = c.getContext("2d", { willReadFrequently: true })!;
  x.drawImage(img, 0, 0, 16, 16);
  const d = x.getImageData(0, 0, 16, 16).data;
  let r = 0;
  let g = 0;
  let b = 0;
  for (let i = 0; i < d.length; i += 4) {
    r += d[i]!;
    g += d[i + 1]!;
    b += d[i + 2]!;
  }
  const n = (d.length / 4) * 255;
  return [Math.max(0.05, r / n), Math.max(0.05, g / n), Math.max(0.05, b / n)];
}

/** Charge les textures de grain (version hiver si elle existe). */
export function loadDetails(
  winter: boolean,
  base = import.meta.env.BASE_URL,
): Promise<DetailSet | null> {
  const key = winter ? "winter" : "summer";
  let p = cache.get(key);
  if (!p) {
    p = (async () => {
      const textures = {} as Record<DetailKind, Texture>;
      const means = {} as Record<DetailKind, [number, number, number]>;
      for (const k of DETAIL_KINDS) {
        const img =
          (winter ? await loadImage(`${base}ground/${k}@winter.png`) : null) ??
          (await loadImage(`${base}ground/${k}.png`));
        if (!img) {
          if (k === "grass") return null;
          continue;
        }
        const t = Texture.from(img);
        t.source.addressMode = "repeat";
        t.source.scaleMode = "linear";
        t.source.autoGenerateMipmaps = true;
        t.source.updateMipmaps();
        textures[k] = t;
        means[k] = meanColor(img);
      }
      // Matière absente : on prend l'herbe (grain neutre plutôt que rien).
      for (const k of DETAIL_KINDS) {
        textures[k] ??= textures.grass;
        means[k] ??= means.grass;
      }
      return { textures, means };
    })();
    cache.set(key, p);
  }
  return p;
}

const vertex = /* glsl */ `
in vec2 aPosition;
in vec2 aUV;
out vec2 vUV;
out vec2 vWorld;
uniform mat3 uProjectionMatrix;
uniform mat3 uWorldTransformMatrix;
uniform mat3 uTransformMatrix;
void main() {
  mat3 mvp = uProjectionMatrix * uWorldTransformMatrix * uTransformMatrix;
  gl_Position = vec4((mvp * vec3(aPosition, 1.0)).xy, 0.0, 1.0);
  vUV = aUV;
  vWorld = aPosition;
}
`;

const fragment = /* glsl */ `
in vec2 vUV;
in vec2 vWorld;
out vec4 finalColor;
uniform sampler2D uPainted;
uniform sampler2D uWeights;
uniform sampler2D uGrass;
uniform sampler2D uRock;
uniform sampler2D uSand;
uniform sampler2D uForest;
uniform vec3 uMeanGrass;
uniform vec3 uMeanRock;
uniform vec3 uMeanSand;
uniform vec3 uMeanForest;
uniform float uRepeat;
uniform float uStrength;

// Deux lectures à des échelles et décalages différents : la répétition ne se voit plus.
vec3 grain(sampler2D t, vec3 mean, vec2 p) {
  vec3 a = texture(t, p).rgb;
  vec3 b = texture(t, p * 0.381 + vec2(0.37, 0.61)).rgb;
  return clamp(mix(a, b, 0.4) / mean, 0.35, 1.9);
}

void main() {
  vec4 base = texture(uPainted, vUV);
  if (base.a < 0.003) discard;
  // Monde -> cases (sans relief) : la texture est posée à plat sur le sol.
  vec2 tile = vec2(vWorld.x / 32.0 + vWorld.y / 16.0, vWorld.y / 16.0 - vWorld.x / 32.0) * 0.5;
  vec2 p = tile / uRepeat;
  vec3 w = texture(uWeights, vUV).rgb;
  float g = max(0.0, 1.0 - w.r - w.g - w.b);
  vec3 d = grain(uGrass, uMeanGrass, p) * g
         + grain(uRock, uMeanRock, p * 1.3) * w.r
         + grain(uSand, uMeanSand, p * 1.6) * w.g
         + grain(uForest, uMeanForest, p * 1.2) * w.b;
  d /= max(0.001, g + w.r + w.g + w.b);
  vec3 rgb = base.rgb * mix(vec3(1.0), d, uStrength * base.a);
  finalColor = vec4(rgb, base.a);
}
`;

let program: GlProgram | null = null;

/** Maillage du sol : un rectangle couvrant la carte peinte. */
export function groundMesh(
  map: PaintedMap,
  weights: HTMLCanvasElement,
  details: DetailSet,
): Mesh<Geometry, Shader> {
  program ??= GlProgram.from({ vertex, fragment, name: "odin-ground" });
  const x0 = map.x;
  const y0 = map.y;
  const x1 = map.x + map.canvas.width / map.scale;
  const y1 = map.y + map.canvas.height / map.scale;
  const geometry = new Geometry({
    attributes: {
      aPosition: [x0, y0, x1, y0, x1, y1, x0, y1],
      aUV: [0, 0, 1, 0, 1, 1, 0, 1],
    },
    indexBuffer: [0, 1, 2, 0, 2, 3],
  });
  const t = details.textures;
  const m = details.means;
  const shader = new Shader({
    glProgram: program,
    resources: {
      uPainted: Texture.from(map.canvas).source,
      uWeights: Texture.from(weights).source,
      uGrass: t.grass.source,
      uRock: t.rock.source,
      uSand: t.sand.source,
      uForest: t.forest.source,
      groundUniforms: {
        uMeanGrass: { value: m.grass, type: "vec3<f32>" },
        uMeanRock: { value: m.rock, type: "vec3<f32>" },
        uMeanSand: { value: m.sand, type: "vec3<f32>" },
        uMeanForest: { value: m.forest, type: "vec3<f32>" },
        uRepeat: { value: 5, type: "f32" },
        uStrength: { value: 0.85, type: "f32" },
      },
    },
  });
  return new Mesh({ geometry, shader });
}
