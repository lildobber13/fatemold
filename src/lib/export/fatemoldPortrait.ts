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
  logoSrc: string;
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

const drawDetailRow = (
  ctx: CanvasRenderingContext2D,
  label: string,
  value: string,
  x: number,
  y: number,
  rowWidth: number,
  theme: ReturnType<typeof getCanvasTheme>
) => {
  // Draw a subtle bottom border
  ctx.strokeStyle = "rgba(139, 90, 43, 0.3)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x, y + 56);
  ctx.lineTo(x + rowWidth, y + 56);
  ctx.stroke();

  // Label on left
  ctx.fillStyle = theme.mutedForeground;
  ctx.font = "18px 'Press Start 2P', monospace";
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText(label.toUpperCase(), x, y + 28);

  // Value on right
  ctx.fillStyle = theme.foreground;
  ctx.font = "20px 'Press Start 2P', monospace";
  ctx.textAlign = "right";
  ctx.fillText(value, x + rowWidth, y + 28);
};

/**
 * Renders a 1080x1920 portrait matching the on-screen card style.
 */
export const renderFatemoldPortraitCanvas = async ({
  gameName,
  character,
  woodTextureSrc,
  logoSrc,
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

  // Background with wood texture
  try {
    const wood = await loadImage(woodTextureSrc);
    const scale = Math.max(outW / wood.width, outH / wood.height);
    const w = wood.width * scale;
    const h = wood.height * scale;
    const ox = (outW - w) / 2;
    const oy = (outH - h) / 2;
    ctx.drawImage(wood, ox, oy, w, h);
    ctx.fillStyle = "rgba(10, 5, 3, 0.75)";
    ctx.fillRect(0, 0, outW, outH);
  } catch {
    ctx.fillStyle = theme.card;
    ctx.fillRect(0, 0, outW, outH);
  }

  // Calculate content heights first to size the card properly
  const cardPad = 40;
  const gameNameHeight = 60;
  const charNameHeight = 60;
  const dividerHeight = 60;
  const classSectionHeight = 130;
  const weaponSectionHeight = 110;
  const startingItemHeight = character.equipment.startingItem ? 80 : 0;
  const appearanceTitleHeight = 60;
  const appearanceRowHeight = 70;
  const appearanceRows = 3;
  const appearanceBoxPadding = 40;
  const appearanceBoxHeight = appearanceTitleHeight + (appearanceRows * appearanceRowHeight) + appearanceBoxPadding;
  
  const totalContentHeight = cardPad + gameNameHeight + charNameHeight + dividerHeight + 
                             classSectionHeight + weaponSectionHeight + startingItemHeight + dividerHeight + 
                             appearanceBoxHeight + cardPad + 24;

  const cardW = 960;
  const cardX = (outW - cardW) / 2;
  const cardH = totalContentHeight;
  
  // Position card with bottom margin (moved up)
  const bottomMargin = 140;
  const cardY = outH - cardH - bottomMargin;
  
  // Calculate header area (space above the card)
  const headerGap = cardY;
  
  // Load logo first to get its dimensions for centering
  let logoW = 0;
  let logoH = 0;
  let logoImg: HTMLImageElement | null = null;
  
  try {
    logoImg = await loadImage(logoSrc);
    const logoMaxWidth = 1000;
    const logoScale = Math.min(logoMaxWidth / logoImg.width, 1.5);
    logoW = logoImg.width * logoScale;
    logoH = logoImg.height * logoScale;
  } catch {
    // Will use text fallback
  }
  
  // Calculate total header content height (logo + gap + subtitle + gap + divider)
  const subtitleFontSize = 24;
  const logoSubtitleGap = 30;
  const subtitleDividerGap = 40;
  const dividerLineHeight = 3;
  
  const headerContentHeight = logoImg 
    ? logoH + logoSubtitleGap + subtitleFontSize + subtitleDividerGap + dividerLineHeight
    : 100 + logoSubtitleGap + subtitleFontSize + subtitleDividerGap + dividerLineHeight; // fallback text height
  
  // Center header content vertically in the gap
  const headerStartY = (headerGap - headerContentHeight) / 2;
  
  // Draw logo
  let subtitleY: number;
  if (logoImg) {
    const logoX = (outW - logoW) / 2;
    const logoY = headerStartY;
    ctx.drawImage(logoImg, logoX, logoY, logoW, logoH);
    subtitleY = logoY + logoH + logoSubtitleGap;
  } else {
    // Fallback to text if logo fails to load
    ctx.fillStyle = theme.primary;
    ctx.font = "bold 100px 'Press Start 2P', monospace";
    drawCenteredText(ctx, "FATEMOLD", outW / 2, headerStartY + 50);
    subtitleY = headerStartY + 100 + logoSubtitleGap;
  }

  // Subtitle (white text)
  ctx.fillStyle = "#FFFFFF";
  ctx.font = `${subtitleFontSize}px 'Press Start 2P', monospace`;
  drawCenteredText(ctx, "SOULS CHARACTER RANDOMIZER", outW / 2, subtitleY);

  // Decorative divider
  const dividerY = subtitleY + subtitleDividerGap;
  const gradient = ctx.createLinearGradient(outW / 2 - 240, 0, outW / 2 + 240, 0);
  gradient.addColorStop(0, "transparent");
  gradient.addColorStop(0.5, theme.primary);
  gradient.addColorStop(1, "transparent");
  ctx.strokeStyle = gradient;
  ctx.lineWidth = dividerLineHeight;
  ctx.beginPath();
  ctx.moveTo(outW / 2 - 240, dividerY);
  ctx.lineTo(outW / 2 + 240, dividerY);
  ctx.stroke();

  // Card background with pixel border effect
  ctx.fillStyle = "rgba(26, 18, 11, 0.85)";
  ctx.fillRect(cardX, cardY, cardW, cardH);

  // Outer border
  ctx.strokeStyle = "rgba(139, 90, 43, 0.6)";
  ctx.lineWidth = 4;
  ctx.strokeRect(cardX + 2, cardY + 2, cardW - 4, cardH - 4);

  // Inner border
  ctx.strokeStyle = "rgba(139, 90, 43, 0.3)";
  ctx.lineWidth = 2;
  ctx.strokeRect(cardX + 10, cardY + 10, cardW - 20, cardH - 20);

  let currentY = cardY + cardPad + 10;

  // Game name (small, muted)
  ctx.fillStyle = theme.mutedForeground;
  ctx.font = "16px 'Press Start 2P', monospace";
  drawCenteredText(ctx, gameName.toUpperCase(), outW / 2, currentY);
  currentY += gameNameHeight;

  // Character name (large, glowing orange)
  ctx.fillStyle = theme.primary;
  ctx.font = "bold 42px 'Press Start 2P', monospace";
  drawCenteredText(ctx, character.name, outW / 2, currentY);

  // Bottom border under name
  currentY += charNameHeight;
  const divGradient = ctx.createLinearGradient(cardX + cardPad, 0, cardX + cardW - cardPad, 0);
  divGradient.addColorStop(0, "transparent");
  divGradient.addColorStop(0.5, "rgba(139, 90, 43, 0.5)");
  divGradient.addColorStop(1, "transparent");
  ctx.strokeStyle = divGradient;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cardX + cardPad, currentY);
  ctx.lineTo(cardX + cardW - cardPad, currentY);
  ctx.stroke();
  currentY += dividerHeight;

  // Class section
  ctx.fillStyle = theme.mutedForeground;
  ctx.font = "16px 'Press Start 2P', monospace";
  drawCenteredText(ctx, "CLASS", outW / 2, currentY);
  currentY += 50;

  ctx.fillStyle = theme.foreground;
  ctx.font = "28px 'Press Start 2P', monospace";
  drawCenteredText(ctx, character.gameClass.name, outW / 2, currentY);
  currentY += 80;

  // Weapon/Magic section
  const weaponLabel = getEquipmentLabel(character.equipment.weaponType);
  ctx.fillStyle = theme.mutedForeground;
  ctx.font = "16px 'Press Start 2P', monospace";
  drawCenteredText(ctx, weaponLabel.toUpperCase(), outW / 2, currentY);
  currentY += 50;

  ctx.fillStyle = theme.primary;
  ctx.font = "24px 'Press Start 2P', monospace";
  drawCenteredText(ctx, character.equipment.weapon, outW / 2, currentY);
  currentY += 60;

  // Starting Item section (if exists)
  if (character.equipment.startingItem) {
    ctx.fillStyle = theme.mutedForeground;
    ctx.font = "16px 'Press Start 2P', monospace";
    drawCenteredText(ctx, "STARTING ITEM", outW / 2, currentY);
    currentY += 50;

    ctx.fillStyle = theme.foreground;
    ctx.font = "20px 'Press Start 2P', monospace";
    drawCenteredText(ctx, character.equipment.startingItem, outW / 2, currentY);
    currentY += 30;
  }

  // Divider before appearance
  ctx.strokeStyle = divGradient;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cardX + cardPad, currentY);
  ctx.lineTo(cardX + cardW - cardPad, currentY);
  ctx.stroke();
  currentY += 50;

  // Appearance box - sized to fit content with padding
  const boxX = cardX + 24;
  const boxW = cardW - 48;
  const boxY = currentY;
  
  // Calculate box height based on content
  const titleHeight = 60;
  const rowHeight = 70;
  const totalRows = 3;
  const boxPadding = 40;
  const boxH = titleHeight + (totalRows * rowHeight) + boxPadding;

  // Box background
  ctx.fillStyle = "rgba(0, 0, 0, 0.25)";
  ctx.fillRect(boxX, boxY, boxW, boxH);

  // Box border (inset style)
  ctx.strokeStyle = "rgba(139, 90, 43, 0.4)";
  ctx.lineWidth = 2;
  ctx.strokeRect(boxX + 1, boxY + 1, boxW - 2, boxH - 2);

  // Appearance title
  ctx.fillStyle = theme.primary;
  ctx.font = "18px 'Press Start 2P', monospace";
  drawCenteredText(ctx, "APPEARANCE", outW / 2, boxY + 35);

  // Detail rows in 2 columns
  const d = character.details;
  const colPad = 36;
  const colWidth = (boxW - colPad * 3) / 2;
  const leftX = boxX + colPad;
  const rightX = boxX + colPad * 2 + colWidth;
  let rowY = boxY + titleHeight;

  // Row 1: Gender / Build
  drawDetailRow(ctx, "Gender", d.gender, leftX, rowY, colWidth, theme);
  drawDetailRow(ctx, "Build", d.build, rightX, rowY, colWidth, theme);
  rowY += rowHeight;

  // Row 2: Age / Eyes
  drawDetailRow(ctx, "Age", d.age, leftX, rowY, colWidth, theme);
  drawDetailRow(ctx, "Eyes", d.eyeColor, rightX, rowY, colWidth, theme);
  rowY += rowHeight;

  // Row 3: Hair / Style
  drawDetailRow(ctx, "Hair", d.hairColor, leftX, rowY, colWidth, theme);
  drawDetailRow(ctx, "Style", d.hairStyle, rightX, rowY, colWidth, theme);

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
