import type { GameClass, CharacterDetails } from "@/data/gameData";
import type { ClassEquipment } from "@/data/classEquipment";
import { getEquipmentLabel } from "@/data/classEquipment";
import { getCanvasTheme } from "./canvasTheme";
import { loadImage, waitForFonts } from "./imageUtils";

export type ExportCharacter = {
  name: string;
  gameClass: GameClass;
  details: CharacterDetails;
  equipment: ClassEquipment;
};

type RenderArgs = {
  gameName: string;
  character: ExportCharacter;
  woodTextureSrc: string;
};

const drawPixelRect = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  border: number,
  fillStyle: string,
  strokeStyle: string
) => {
  ctx.fillStyle = fillStyle;
  ctx.fillRect(x, y, w, h);

  ctx.strokeStyle = strokeStyle;
  ctx.lineWidth = border;
  ctx.strokeRect(x + border / 2, y + border / 2, w - border, h - border);
};

const drawCenteredText = (
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number
) => {
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, x, y);
};

const drawLabelValue = (
  ctx: CanvasRenderingContext2D,
  label: string,
  value: string,
  x: number,
  y: number,
  w: number,
  theme: ReturnType<typeof getCanvasTheme>
) => {
  // label
  ctx.fillStyle = theme.mutedForeground;
  ctx.font = "12px 'Press Start 2P', monospace";
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillText(label.toUpperCase(), x, y);

  // value (truncate if needed)
  ctx.fillStyle = theme.foreground;
  ctx.font = "14px 'Press Start 2P', monospace";
  const maxW = w;
  let out = value;
  while (out.length > 0 && ctx.measureText(out).width > maxW) {
    out = out.slice(0, -1);
  }
  if (out !== value && out.length >= 3) out = `${out.slice(0, -3)}...`;
  ctx.fillText(out, x, y + 18);
};

/**
 * Deterministic export renderer: draws a complete 1080x1920 portrait image
 * from character data (no DOM screenshotting).
 */
export const renderFatemoldPortraitCanvas = async ({
  gameName,
  character,
  woodTextureSrc,
}: RenderArgs) => {
  await waitForFonts();
  const theme = getCanvasTheme();

  const outW = 1080;
  const outH = 1920;
  const canvas = document.createElement("canvas");
  canvas.width = outW;
  canvas.height = outH;

  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Failed to create canvas context");

  // Background
  try {
    const wood = await loadImage(woodTextureSrc);
    const scale = Math.max(outW / wood.width, outH / wood.height);
    const w = wood.width * scale;
    const h = wood.height * scale;
    const ox = (outW - w) / 2;
    const oy = (outH - h) / 2;
    ctx.drawImage(wood, ox, oy, w, h);
    ctx.fillStyle = "rgba(10, 5, 3, 0.72)";
    ctx.fillRect(0, 0, outW, outH);
  } catch {
    ctx.fillStyle = theme.card;
    ctx.fillRect(0, 0, outW, outH);
  }

  // Header brand
  ctx.fillStyle = theme.primary;
  ctx.font = "bold 72px 'Press Start 2P', monospace";
  drawCenteredText(ctx, "FATEMOLD", outW / 2, 110);

  ctx.fillStyle = theme.mutedForeground;
  ctx.font = "16px 'Press Start 2P', monospace";
  drawCenteredText(ctx, "SOULS CHARACTER RANDOMIZER", outW / 2, 170);

  // Divider
  ctx.strokeStyle = theme.primary;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(outW / 2 - 280, 200);
  ctx.lineTo(outW / 2 + 280, 200);
  ctx.stroke();

  // Card layout (fixed, never clips)
  const cardX = 60;
  const cardY = 260;
  const cardW = outW - cardX * 2;
  const cardH = outH - cardY - 140;
  drawPixelRect(ctx, cardX, cardY, cardW, cardH, 4, "rgba(0,0,0,0.25)", theme.border);

  const pad = 40;
  const innerX = cardX + pad;
  const innerY = cardY + pad;
  const innerW = cardW - pad * 2;

  // Game name
  ctx.fillStyle = theme.mutedForeground;
  ctx.font = "12px 'Press Start 2P', monospace";
  drawCenteredText(ctx, gameName.toUpperCase(), outW / 2, innerY + 8);

  // Character name
  ctx.fillStyle = theme.primary;
  ctx.font = "28px 'Press Start 2P', monospace";
  drawCenteredText(ctx, character.name, outW / 2, innerY + 56);

  // Class
  ctx.fillStyle = theme.mutedForeground;
  ctx.font = "12px 'Press Start 2P', monospace";
  drawCenteredText(ctx, "CLASS", outW / 2, innerY + 108);
  ctx.fillStyle = theme.foreground;
  ctx.font = "18px 'Press Start 2P', monospace";
  drawCenteredText(ctx, character.gameClass.name, outW / 2, innerY + 142);

  // Weapon / magic
  const weaponLabel = getEquipmentLabel(character.equipment.weaponType).toUpperCase();
  ctx.fillStyle = theme.mutedForeground;
  ctx.font = "12px 'Press Start 2P', monospace";
  drawCenteredText(ctx, weaponLabel, outW / 2, innerY + 196);
  ctx.fillStyle = theme.primary;
  ctx.font = "14px 'Press Start 2P', monospace";
  drawCenteredText(ctx, character.equipment.weapon, outW / 2, innerY + 228);

  // Appearance box
  const boxX = innerX;
  const boxY = innerY + 280;
  const boxW = innerW;
  const boxH = 520; // fixed height with generous spacing
  drawPixelRect(ctx, boxX, boxY, boxW, boxH, 3, "rgba(0,0,0,0.22)", theme.border);

  ctx.fillStyle = theme.primary;
  ctx.font = "12px 'Press Start 2P', monospace";
  drawCenteredText(ctx, "APPEARANCE", outW / 2, boxY + 34);

  const colGap = 48;
  const colW = (boxW - colGap) / 2;
  const leftX = boxX + 28;
  const rightX = leftX + colW + colGap;
  const row1Y = boxY + 80;
  const rowGap = 120;

  const d = character.details;
  drawLabelValue(ctx, "Gender", d.gender, leftX, row1Y, colW - 28, theme);
  drawLabelValue(ctx, "Build", d.build, rightX, row1Y, colW - 28, theme);
  drawLabelValue(ctx, "Age", d.age, leftX, row1Y + rowGap, colW - 28, theme);
  drawLabelValue(ctx, "Eyes", d.eyeColor, rightX, row1Y + rowGap, colW - 28, theme);
  drawLabelValue(ctx, "Hair", d.hairColor, leftX, row1Y + rowGap * 2, colW - 28, theme);
  drawLabelValue(ctx, "Style", d.hairStyle, rightX, row1Y + rowGap * 2, colW - 28, theme);

  // Footer
  ctx.fillStyle = theme.mutedForeground;
  ctx.font = "12px 'Press Start 2P', monospace";
  drawCenteredText(ctx, "fatemold.lovable.app", outW / 2, outH - 70);

  return canvas;
};

export const renderFatemoldPortraitBlob = async (args: RenderArgs): Promise<Blob> => {
  const canvas = await renderFatemoldPortraitCanvas(args);
  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (b) => {
        if (!b) return reject(new Error("Failed to create blob from canvas"));
        resolve(b);
      },
      "image/png",
      1.0
    );
  });
  return blob;
};
