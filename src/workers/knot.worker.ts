import { drawKnot, type KnotFrame } from '../utils/drawKnot';

const surface = new OffscreenCanvas(1, 1);
const context = surface.getContext('2d');
self.onmessage = ({ data }: MessageEvent<KnotFrame>) => {
  if (!context) {
    self.postMessage(null);
    return;
  }
  drawKnot(context, data);
  const image = surface.transferToImageBitmap();
  self.postMessage(image, { transfer: [image] });
};
