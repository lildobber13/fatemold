export const loadImage = (src: string): Promise<HTMLImageElement> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
};

export const waitForFonts = async () => {
  // Ensure the pixel font is ready before canvas text measurements/drawing.
  // This is supported in modern browsers; fallback is no-op.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const fonts = (document as any).fonts as FontFaceSet | undefined;
  if (fonts?.ready) await fonts.ready;
};
