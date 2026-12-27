import jsQR from "jsqr";

// Keep the full-resolution frame out of React state and bound decoder work.
export function decodeFrame(source: HTMLVideoElement | ImageBitmap) {
  const [w,h] = source instanceof HTMLVideoElement
    ? [source.videoWidth,source.videoHeight] : [source.width,source.height];
  if (!w || !h) return null;
  const scale = Math.min(1, 1280 / Math.max(w,h));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(w*scale);
  canvas.height = Math.round(h*scale);
  const ctx = canvas.getContext("2d", {willReadFrequently:true});
  if (!ctx) throw Error();
  ctx.fillStyle = "white";
  ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.drawImage(source,0,0,canvas.width,canvas.height);
  const {data,width,height} = ctx.getImageData(0,0,canvas.width,canvas.height);
  return jsQR(data,width,height,{ inversionAttempts:"dontInvert" })?.data ?? null;
}

export async function readImage(file: File) {
  if (!["image/png","image/jpeg"].includes(file.type) || file.size >= 5_000_000) return null;
  const bytes = new Uint8Array(await file.slice(0,8).arrayBuffer());
  const png = [137,80,78,71,13,10,26,10].every((n,i) => bytes[i] === n);
  if (!(png || (bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255))) return null;
  const image = await createImageBitmap(file);
  try {
    if (image.width * image.height > 16_000_000) return null;
    return decodeFrame(image);
  } finally { image.close(); }
}
