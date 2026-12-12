/** Dieux sur la carte : silhouettes lumineuses, plus grandes que les habitants. */

import type { Graphics } from "pixi.js";

interface GodLook {
  robe: number;
  trim: number;
  hair: number;
  glow: number;
}

const LOOKS: Record<string, GodLook> = {
  odin: { robe: 0x4a5160, trim: 0x2a2f3a, hair: 0xd8d8d8, glow: 0xa8c8ff },
  thor: { robe: 0x9a2f24, trim: 0x5a2a18, hair: 0xd0782a, glow: 0xfff08a },
  freyja: { robe: 0x3f8f5a, trim: 0xe8d8a0, hair: 0xf0d060, glow: 0xffd0f0 },
  tyr: { robe: 0x6a6f78, trim: 0x3a2a1a, hair: 0x8a5a2a, glow: 0xffc080 },
  njord: { robe: 0x2f6a7a, trim: 0x1a3a44, hair: 0xb0b8bc, glow: 0x80e0ff },
  frigg: { robe: 0x7a4a6a, trim: 0xe8d8b0, hair: 0xe8d8b8, glow: 0xffe0f8 },
  heimdall: { robe: 0xd8d0b8, trim: 0x8a7a50, hair: 0xe8c860, glow: 0xfff8d0 },
  skadi: { robe: 0xdfe8f0, trim: 0x5a6a7a, hair: 0x2a2a2a, glow: 0xd0f0ff },
  loki: { robe: 0x1f3a24, trim: 0x111a12, hair: 0x2a2a2a, glow: 0x60ff60 },
};

export function drawGod(
  g: Graphics,
  god: string,
  x: number,
  y: number,
  now: number,
  hostile = false,
): void {
  const look = LOOKS[god] ?? LOOKS.odin!;
  const pulse = 0.5 + Math.sin(now / 300) * 0.2;
  // Halo (rouge sang pour un dieu en colère qui attaque la cité).
  const glow = hostile && god !== "loki" ? 0xff3020 : look.glow;
  g.ellipse(x, y - 26, 22, 34).fill({ color: glow, alpha: 0.18 * pulse + 0.08 });
  g.ellipse(x, y, 13, 5).fill({ color: 0x000000, alpha: 0.3 });
  // Robe / manteau.
  g.poly([x - 11, y, x + 11, y, x + 6, y - 30, x - 6, y - 30]).fill({ color: look.robe });
  g.poly([x - 11, y, x - 4, y, x - 3, y - 30, x - 6, y - 30]).fill({
    color: look.trim,
    alpha: 0.6,
  });
  // Tête.
  g.circle(x, y - 35, 6).fill({ color: 0xf0c8a0 });
  g.ellipse(x, y - 30, 5, 5).fill({ color: look.hair }); // barbe ou cheveux
  switch (god) {
    case "odin":
      // Chapeau à large bord, œil unique, lance.
      g.ellipse(x, y - 40, 10, 3).fill({ color: 0x2a2f3a });
      g.poly([x - 5, y - 40, x + 5, y - 40, x + 2, y - 48, x - 2, y - 48]).fill({
        color: 0x2a2f3a,
      });
      g.rect(x + 13, y - 50, 2, 50).fill({ color: 0x8a6a40 });
      g.poly([x + 11, y - 50, x + 17, y - 50, x + 14, y - 58]).fill({ color: 0xc0c8d0 });
      // Corbeaux.
      g.ellipse(x - 14, y - 52 + Math.sin(now / 200) * 2, 4, 2).fill({ color: 0x111111 });
      g.ellipse(x + 2, y - 58 + Math.cos(now / 220) * 2, 4, 2).fill({ color: 0x111111 });
      break;
    case "njord":
      // Trident de pêcheur et filet.
      g.rect(x + 13, y - 50, 2, 50).fill({ color: 0x8a6a40 });
      g.poly([x + 10, y - 50, x + 11, y - 58, x + 12, y - 50]).fill({ color: 0xc0c8d0 });
      g.poly([x + 13, y - 50, x + 14, y - 60, x + 15, y - 50]).fill({ color: 0xc0c8d0 });
      g.poly([x + 16, y - 50, x + 17, y - 58, x + 18, y - 50]).fill({ color: 0xc0c8d0 });
      break;
    case "frigg":
      // Quenouille et fil d'or.
      g.rect(x - 15, y - 40, 2, 30).fill({ color: 0x8a6a40 });
      g.ellipse(x - 14, y - 42, 4, 6).fill({ color: 0xf0e0a0 });
      break;
    case "heimdall":
      // Gjallarhorn.
      g.poly([x + 6, y - 30, x + 22, y - 40, x + 24, y - 34, x + 8, y - 27]).fill({
        color: 0xe8d8a0,
      });
      break;
    case "skadi":
      // Arc et skis.
      g.arc(x - 13, y - 28, 12, -1.2, 1.2).stroke({ width: 2, color: 0x6a4a2a });
      g.rect(x - 14, y - 1, 28, 2).fill({ color: 0x8a6a40 });
      break;
    case "tyr":
      // Épée levée de la main gauche (Tyr a perdu la droite) et bouclier rond.
      g.rect(x - 15, y - 52, 2, 26).fill({ color: 0xd0d4da });
      g.rect(x - 18, y - 28, 8, 2).fill({ color: 0x8a6a40 });
      g.circle(x + 10, y - 20, 7).fill({ color: 0x8a2a20 });
      g.circle(x + 10, y - 20, 2).fill({ color: 0xd9a441 });
      break;
    case "thor":
      // Mjöllnir et éclairs.
      g.rect(x + 11, y - 26, 2, 12).fill({ color: 0x6a4a2a });
      g.rect(x + 7, y - 32, 10, 7).fill({ color: 0x9aa0a8 });
      if (Math.sin(now / 90) > 0.6) {
        g.poly([x + 12, y - 34, x + 16, y - 44, x + 13, y - 44, x + 18, y - 56]).stroke({
          width: 2,
          color: 0xfff08a,
        });
      }
      break;
    case "freyja":
      // Longue chevelure, collier d'or, chats.
      g.poly([x - 6, y - 36, x + 6, y - 36, x + 8, y - 22, x - 8, y - 22]).fill({
        color: look.hair,
      });
      g.circle(x, y - 29, 2).fill({ color: 0xffd040 });
      g.ellipse(x - 15, y - 3, 4, 3).fill({ color: 0x8a8a8a });
      g.ellipse(x + 15, y - 3, 4, 3).fill({ color: 0xd8a060 });
      break;
    case "loki": {
      // Casque à cornes, flammes vertes.
      g.poly([x - 6, y - 39, x - 11, y - 50, x - 3, y - 41]).fill({ color: 0x2a2a2a });
      g.poly([x + 6, y - 39, x + 11, y - 50, x + 3, y - 41]).fill({ color: 0x2a2a2a });
      for (let k = 0; k < 3; k++) {
        const phase = (now / 400 + k / 3) % 1;
        g.circle(x - 8 + k * 8, y - 10 - phase * 24, 4 * (1 - phase) + 1).fill({
          color: 0x60ff60,
          alpha: 0.7 * (1 - phase),
        });
      }
      break;
    }
  }
}

const HERO_COLORS: Record<string, { tunic: number; hair: number; shield: number }> = {
  sigurd: { tunic: 0x7a2a1a, hair: 0xd9a441, shield: 0xd9a441 },
  brynhild: { tunic: 0xe8e0d0, hair: 0xf0d060, shield: 0x8fb6d9 },
  beowulf: { tunic: 0x3a5a2a, hair: 0x8a5a2a, shield: 0xc0c8d0 },
  ragnar: { tunic: 0x2f5a8a, hair: 0xb0b0a0, shield: 0xe8d8b0 },
};

/** Héros : guerrier en armes, auréole dorée discrète. */
export function drawHero(g: Graphics, hero: string, x: number, y: number, now: number): void {
  const c = HERO_COLORS[hero] ?? HERO_COLORS.sigurd!;
  g.ellipse(x, y - 18, 13, 22).fill({ color: 0xffe080, alpha: 0.12 + Math.sin(now / 350) * 0.04 });
  g.ellipse(x, y, 9, 4).fill({ color: 0x000000, alpha: 0.3 });
  g.rect(x - 4, y - 8, 3, 8).fill({ color: 0x3a2a1a });
  g.rect(x + 1, y - 8, 3, 8).fill({ color: 0x3a2a1a });
  g.poly([x - 7, y - 8, x + 7, y - 8, x + 5, y - 24, x - 5, y - 24]).fill({ color: c.tunic });
  g.circle(x, y - 29, 5).fill({ color: 0xf0c8a0 });
  g.ellipse(x, y - 33, 5, 3).fill({ color: 0x9aa0a8 }); // casque
  g.ellipse(x, y - 26, 4, 3).fill({ color: c.hair });
  if (hero === "brynhild") {
    // Ailes de valkyrie.
    g.poly([x - 5, y - 24, x - 16, y - 34, x - 6, y - 18]).fill({ color: 0xffffff, alpha: 0.85 });
    g.poly([x + 5, y - 24, x + 16, y - 34, x + 6, y - 18]).fill({ color: 0xffffff, alpha: 0.85 });
  }
  g.circle(x - 8, y - 16, 5)
    .fill({ color: c.shield })
    .stroke({ width: 1, color: 0x2a1a10 });
  g.rect(x + 7, y - 34, 2, 18).fill({ color: 0xd8dce0 }); // épée
  g.rect(x + 5, y - 18, 6, 2).fill({ color: 0x6a4a2a });
}
