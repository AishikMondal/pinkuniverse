// Central media registry for the fifteen photographs.
// Captions and alt text are deliberately neutral until you replace them with your own words.
export interface Photo {
  id: number;
  imageUrl: string;
  caption: string;
  alt: string;
  width: number;
  height: number;
  date?: string; // Optional ISO date, YYYY-MM-DD. Dated photos sort chronologically.
  category?: string;
}

// Keep every ImageKit URL here; components only read from this list.
const imagekit = 'https://ik.imagekit.io/s5mzdtoem/Sanhita/';

export const gallery: Photo[] = [
  { id: 1, imageUrl: `${imagekit}WhatsApp%20Image%202026-12-05%20at%202.39.11%20AM.jpeg`, caption: 'A moment from the collection.', alt: 'Landscape photograph 1 of 15', width: 1600, height: 1200 },
  { id: 2, imageUrl: `${imagekit}WhatsApp%20Image%202026-12-05%20at%202.39.16%20AM.jpeg`, caption: 'A moment from the collection.', alt: 'Portrait photograph 2 of 15', width: 1200, height: 1600 },
  { id: 3, imageUrl: `${imagekit}WhatsApp%20Image%202026-12-05%20at%202.39.11%20AM%20(1).jpeg`, caption: 'A moment from the collection.', alt: 'Portrait photograph 3 of 15', width: 899, height: 1600 },
  { id: 4, imageUrl: `${imagekit}WhatsApp%20Image%202026-12-05%20at%202.39.17%20AM.jpeg`, caption: 'A moment from the collection.', alt: 'Portrait photograph 4 of 15', width: 1200, height: 1600 },
  { id: 5, imageUrl: `${imagekit}WhatsApp%20Image%202026-12-05%20at%202.39.16%20AM%20(1).jpeg`, caption: 'A moment from the collection.', alt: 'Portrait photograph 5 of 15', width: 1200, height: 1600 },
  { id: 6, imageUrl: `${imagekit}WhatsApp%20Image%202026-12-05%20at%202.39.12%20AM.jpeg`, caption: 'A moment from the collection.', alt: 'Landscape photograph 6 of 15', width: 1448, height: 1086 },
  { id: 7, imageUrl: `${imagekit}WhatsApp%20Image%202026-12-05%20at%202.39.20%20AM.jpeg`, caption: 'A moment from the collection.', alt: 'Portrait photograph 7 of 15', width: 1200, height: 1600 },
  { id: 8, imageUrl: `${imagekit}WhatsApp%20Image%202026-12-05%20at%202.39.20%20AM%20(1).jpeg`, caption: 'A moment from the collection.', alt: 'Portrait photograph 8 of 15', width: 1200, height: 1600 },
  { id: 9, imageUrl: `${imagekit}WhatsApp%20Image%202026-12-05%20at%202.43.56%20AM.jpeg`, caption: 'A moment from the collection.', alt: 'Portrait photograph 9 of 15', width: 1200, height: 1600 },
  { id: 10, imageUrl: `${imagekit}WhatsApp%20Image%202026-12-05%20at%202.39.10%20AM%20(1).jpeg`, caption: 'A moment from the collection.', alt: 'Portrait photograph 10 of 15', width: 1224, height: 1389 },
  { id: 11, imageUrl: `${imagekit}WhatsApp%20Image%202026-12-05%20at%202.39.17%20AM%20(1).jpeg`, caption: 'A moment from the collection.', alt: 'Portrait photograph 11 of 15', width: 720, height: 1280 },
  { id: 12, imageUrl: `${imagekit}WhatsApp%20Image%202026-12-05%20at%202.39.10%20AM.jpeg`, caption: 'A moment from the collection.', alt: 'Portrait photograph 12 of 15', width: 720, height: 1280 },
  { id: 13, imageUrl: `${imagekit}WhatsApp%20Image%202026-12-05%20at%202.39.20%20AM%20(2).jpeg`, caption: 'A moment from the collection.', alt: 'Portrait photograph 13 of 15', width: 453, height: 657 },
  { id: 14, imageUrl: `${imagekit}WhatsApp%20Image%202026-12-05%20at%202.39.18%20AM.jpeg`, caption: 'A moment from the collection.', alt: 'Portrait photograph 14 of 15', width: 1204, height: 1600 },
  { id: 15, imageUrl: `${imagekit}WhatsApp%20Image%202026-12-05%20at%202.43.56%20AM%20(1).jpeg`, caption: 'A moment from the collection.', alt: 'Portrait photograph 15 of 15', width: 625, height: 794 },
];

// ImageKit handles resizing/compression at the edge. f-auto serves WebP/AVIF to browsers that accept it.
const isImageKit = (url: string) => /^https:\/\/ik\.imagekit\.io\//i.test(url);

export function imageKitUrl(url: string, width: number): string {
  return isImageKit(url) ? `${url}?tr=w-${Math.round(width)},q-80,f-auto` : url;
}

export function imageKitSrc(photo: Photo, width = 800): string {
  return imageKitUrl(photo.imageUrl, Math.min(width, photo.width));
}

export function imageKitSrcSet(photo: Photo): string {
  if (!isImageKit(photo.imageUrl)) return '';
  const widths = [400, 640, 960, 1280, 1600].filter(width => width < photo.width);
  widths.push(photo.width);
  return widths.map(width => `${imageKitSrc(photo, width)} ${width}w`).join(', ');
}
