/**
 * Sol net à tout zoom : la carte peinte (couleurs, côtes, taches, ombres) reste
 * une image basse définition, mais la carte graphique y ajoute le grain de
 * textures carrées sans raccord (herbe, roche, sable, sol de forêt), répétées
 * dans le repère du sol isométrique et lues à pleine définition à chaque image.
 *
 * Les textures viennent de `public/ground/<nom>.png` (images ChatGPT). Sans
 * elles, rien ne change : le sol peint seul est affiché.
 */

import type { GameState } from "@odin/core";
import { Geometry, GlProgram, Mesh, Shader, Texture } from "pixi.js";
import { tileToWorld } from "./iso";
import type { PaintedMap } from "./paintedMap";

export const DETAIL_KINDS = [
  "grass",
  "rock",
  "sand",
  "forest",
  "dirt",
  "gravel",
  "cobble",
  "flagstone",
] as const;
export type DetailKind = (typeof DETAIL_KINDS)[number];

export interface DetailSet {
  textures: Partial<Record<DetailKind, Texture>>;
  /** Couleur moyenne de chaque texture : le grain = texture / moyenne. */
  means: Partial<Record<DetailKind, [number, number, number]>>;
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

/** Charge les textures de grain (version hiver si elle existe). Sans herbe : null. */
export function loadDetails(
  winter: boolean,
  base = import.meta.env.BASE_URL,
): Promise<DetailSet | null> {
  const key = winter ? "winter" : "summer";
  let p = cache.get(key);
  if (!p) {
    p = (async () => {
      const set: DetailSet = { textures: {}, means: {} };
      const imgs = await Promise.all(
        DETAIL_KINDS.map(
          async (k) =>
            (winter ? await loadImage(`${base}ground/${k}@winter.webp`) : null) ??
            (winter ? await loadImage(`${base}ground/${k}@winter.png`) : null) ??
            (await loadImage(`${base}ground/${k}.webp`)) ??
            (await loadImage(`${base}ground/${k}.png`)),
        ),
      );
      DETAIL_KINDS.forEach((k, i) => {
        const img = imgs[i];
        if (!img) return;
        const t = Texture.from(img);
        t.source.addressMode = "repeat";
        t.source.scaleMode = "linear";
        t.source.autoGenerateMipmaps = true;
        t.source.updateMipmaps();
        set.textures[k] = t;
        set.means[k] = meanColor(img);
      });
      return set.textures.grass ? set : null;
    })();
    cache.set(key, p);
  }
  return p;
}

const vertex = /* glsl */ `
in vec2 aPosition;
in vec2 aUV;
in vec2 aTile;
out vec2 vUV;
out vec2 vTile;
uniform mat3 uProjectionMatrix;
uniform mat3 uWorldTransformMatrix;
uniform mat3 uTransformMatrix;
void main() {
  mat3 mvp = uProjectionMatrix * uWorldTransformMatrix * uTransformMatrix;
  gl_Position = vec4((mvp * vec3(aPosition, 1.0)).xy, 0.0, 1.0);
  vUV = aUV;
  vTile = aTile;
}
`;

const fragment = /* glsl */ `
in vec2 vUV;
in vec2 vTile;
out vec4 finalColor;
uniform sampler2D uPainted;
uniform sampler2D uWeights;
uniform sampler2D uRoads;
uniform sampler2D uGrass;
uniform sampler2D uRock;
uniform sampler2D uSand;
uniform sampler2D uForest;
uniform sampler2D uDirt;
uniform sampler2D uGravel;
uniform sampler2D uCobble;
uniform sampler2D uFlag;
uniform vec3 uMeanGrass;
uniform vec3 uMeanRock;
uniform vec3 uMeanSand;
uniform vec3 uMeanForest;
uniform vec2 uMapSize;
uniform float uRepeat;
uniform float uStrength;
uniform float uWinter;

// Deux lectures à des échelles et décalages différents : la répétition ne se voit plus.
vec3 sample2(sampler2D t, vec2 p) {
  return mix(texture(t, p).rgb, texture(t, p * 0.381 + vec2(0.37, 0.61)).rgb, 0.4);
}
vec3 grain(sampler2D t, vec3 mean, vec2 p) {
  return clamp(sample2(t, p) / mean, 0.35, 1.9);
}

void main() {
  vec4 base = texture(uPainted, vUV);
  if (base.a < 0.003) discard;
  // Bord de l'eau : la peinture a une rampe d'alpha large et douce ; on la
  // resserre ici pour un rivage net, lisse même de très près.
  float edgeA = smoothstep(0.38, 0.62, base.a);
  base = vec4(base.rgb / max(base.a, 0.001) * edgeA, edgeA);
  if (base.a < 0.003) discard;
  vec2 p = vTile / uRepeat;
  vec3 w = texture(uWeights, vUV).rgb;
  float g = max(0.0, 1.0 - w.r - w.g - w.b);
  vec3 d = grain(uGrass, uMeanGrass, p) * g
         + grain(uRock, uMeanRock, p * 1.3) * w.r
         + grain(uSand, uMeanSand, p * 1.6) * w.g
         + grain(uForest, uMeanForest, p * 1.2) * w.b;
  d /= max(0.001, g + w.r + w.g + w.b);
  vec3 rgb = base.rgb * mix(vec3(1.0), d, uStrength * base.a);

  // Sable, roche, sol de forêt : la vraie texture, avec des bords irréguliers
  // (bruit) au lieu d'un fondu flou. L'ombre et la lumière du sol peint sont
  // gardées (rapport de luminosité).
  float lum = dot(base.rgb, vec3(0.299, 0.587, 0.114));
  float jag = (texture(uGrass, vTile * 0.31).g - uMeanGrass.g) * 1.4
            + (texture(uRock, vTile * 0.13).r - uMeanRock.r) * 1.0;
  float wr = smoothstep(0.30, 0.66, w.r + jag * 0.8);
  float ws = smoothstep(0.30, 0.60, w.g + jag * 0.45);
  float wf = smoothstep(0.25, 0.65, w.b + jag * 0.35);
  vec3 rockC = sample2(uRock, p * 1.3);
  vec3 sandC = sample2(uSand, p * 1.6);
  vec3 forestC = sample2(uForest, p * 1.2);
  // Hiver : la neige de la texture telle quelle (le grain seul donne des taches).
  float lg = dot(uMeanGrass, vec3(0.299, 0.587, 0.114));
  rgb = mix(rgb, sample2(uGrass, p) * clamp(lum / lg, 0.8, 1.1), uWinter * 0.9 * g);
  float lr = dot(uMeanRock, vec3(0.299, 0.587, 0.114));
  float ls = dot(uMeanSand, vec3(0.299, 0.587, 0.114));
  float lf = dot(uMeanForest, vec3(0.299, 0.587, 0.114));
  // Sable de plage plus chaud et plus clair que la texture (grise).
  rgb = mix(rgb, sandC * vec3(1.12, 1.04, 0.86) * clamp(lum / ls, 0.75, 1.1), ws * 0.75);
  rgb = mix(rgb, forestC * clamp(lum / lf, 0.6, 1.3), wf * 0.7);
  rgb = mix(rgb, rockC * clamp(lum / lr, 0.55, 1.3), wr * 0.9);

  // Chemins : forme lue dans la carte des routes, bords irréguliers.
  // Tracé ondulé : on décale un peu la lecture de la carte des routes.
  vec2 wob = (texture(uRock, vTile * 0.07).rg - uMeanRock.rg) * 0.9
           + (texture(uGrass, vTile * 0.19).gb - uMeanGrass.gb) * 0.5;
  vec4 road = texture(uRoads, (vTile + wob * 0.08) / uMapSize);
  if (road.r > 0.02) {
    float n = dot(texture(uGrass, vTile * 0.9).rgb, vec3(0.33)) - dot(uMeanGrass, vec3(0.33));
    float n2 = texture(uRock, vTile * 0.23).r - uMeanRock.r;
    // Routes d'Asgard : toujours pavées de blanc. Le cachet du quartier les fait
    // passer des pavés clairs (niveau 0) aux grandes dalles blanches (niveau 3).
    float q = 2.0 + road.g / max(road.r, 0.01);
    float paved = 1.0;
    float edge = road.r + (n * 0.9 + n2 * 0.6) * (1.0 - paved * 0.92);
    float m = smoothstep(0.40 - paved * 0.04, 0.56 - paved * 0.1, edge);
    float rim = smoothstep(0.26, 0.40, edge) * (1.0 - m);
    vec2 rp = vTile / 2.2;
    vec3 dirt = sample2(uDirt, rp);
    vec3 gravel = texture(uGravel, rp * 1.2).rgb;
    vec3 cobble = texture(uCobble, vTile / 1.4).rgb;
    vec3 flag = texture(uFlag, vTile / 1.8).rgb;
    vec3 surface = q < 1.0 ? mix(dirt, gravel, smoothstep(0.5, 1.0, q))
                 : q < 2.0 ? mix(gravel, cobble, smoothstep(1.5, 2.0, q))
                 : mix(cobble, flag, smoothstep(2.3, 3.0, q));
    // Pierre blanche : on désature et on éclaircit.
    float sl = dot(surface, vec3(0.33));
    surface = mix(surface, vec3(sl) * vec3(1.30, 1.28, 1.22) + 0.22, 0.8);
    // Terre piétinée au bord, plus sombre ; neige tassée l'hiver.
    vec3 worn = mix(rgb * vec3(0.78, 0.70, 0.58), rgb * 0.92 + 0.08, uWinter);
    // Bordure de pierres claires le long des routes pavées.
    vec3 kerb = mix(worn, vec3(dot(cobble, vec3(0.33))) * 1.1 + 0.30, paved);
    rgb = mix(rgb, kerb, rim * (0.85 + paved * 0.15));
    rgb = mix(rgb, surface, m);
  }
  finalColor = vec4(rgb, base.a);
}
`;

let program: GlProgram | null = null;

export interface SharpGround {
  mesh: Mesh<Geometry, Shader>;
  /** Carte des routes (4 pixels par case) : à redessiner puis `refreshRoads()`. */
  roads: HTMLCanvasElement;
  refreshRoads: () => void;
}

/** Pixels par case de la carte des routes. */
export const ROAD_RES = 4;

/** Maillage du sol, une maille par case (relief compris). */
export function sharpGround(
  state: GameState,
  map: PaintedMap,
  details: DetailSet,
  winter: boolean,
): SharpGround {
  program ??= GlProgram.from({ vertex, fragment, name: "odin-ground" });
  const W = state.width;
  const H = state.height;
  const cw = map.canvas.width;
  const ch = map.canvas.height;
  const pos: number[] = [];
  const uv: number[] = [];
  const tile: number[] = [];
  for (let y = 0; y <= H; y++)
    for (let x = 0; x <= W; x++) {
      const p = tileToWorld(x, y);
      pos.push(p.x, p.y);
      uv.push(((p.x - map.x) * map.scale) / cw, ((p.y - map.y) * map.scale) / ch);
      tile.push(x, y);
    }
  const index: number[] = [];
  const R = W + 1;
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const a = y * R + x;
      index.push(a, a + 1, a + R + 1, a, a + R + 1, a + R);
    }
  const geometry = new Geometry({
    attributes: { aPosition: pos, aUV: uv, aTile: tile },
    indexBuffer: new Uint32Array(index),
  });
  const roads = document.createElement("canvas");
  roads.width = W * ROAD_RES;
  roads.height = H * ROAD_RES;
  const roadTex = Texture.from(roads);
  const t = details.textures;
  const m = details.means;
  const grass = t.grass!;
  const pick = (k: DetailKind, fb: Texture): Texture => t[k] ?? fb;
  const dirt = pick("dirt", pick("sand", grass));
  const gravel = pick("gravel", dirt);
  const cobble = pick("cobble", gravel);
  const shader = new Shader({
    glProgram: program,
    resources: {
      uPainted: Texture.from(map.canvas).source,
      uWeights: Texture.from(map.weights).source,
      uRoads: roadTex.source,
      uGrass: grass.source,
      uRock: pick("rock", grass).source,
      uSand: pick("sand", grass).source,
      uForest: pick("forest", grass).source,
      uDirt: dirt.source,
      uGravel: gravel.source,
      uCobble: cobble.source,
      uFlag: pick("flagstone", cobble).source,
      groundUniforms: {
        uMeanGrass: { value: m.grass!, type: "vec3<f32>" },
        uMeanRock: { value: m.rock ?? m.grass!, type: "vec3<f32>" },
        uMeanSand: { value: m.sand ?? m.grass!, type: "vec3<f32>" },
        uMeanForest: { value: m.forest ?? m.grass!, type: "vec3<f32>" },
        uMapSize: { value: [W, H], type: "vec2<f32>" },
        uRepeat: { value: 5, type: "f32" },
        uStrength: { value: 0.85, type: "f32" },
        uWinter: { value: winter ? 1 : 0, type: "f32" },
      },
    },
  });
  return {
    mesh: new Mesh({ geometry, shader }),
    roads,
    refreshRoads: () => roadTex.source.update(),
  };
}
