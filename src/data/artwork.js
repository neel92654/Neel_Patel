/**
 * Personal artwork collection.
 * Images are converted from /art_images/*.heic into /public/art/*.jpg for browser compatibility.
 *
 * To add new artwork:
 * 1. Place the web-ready image (.jpg / .png / .webp) inside public/art/
 * 2. Append an entry below. Optional fields (title, medium, year, note) can be filled in
 *    when you are ready to document them.
 */

export const ARTWORK_COLLECTION = [
  {
    id: 'plate-01',
    plate: 'Plate 01',
    src: '/art/IMG_4543.jpg',
    alt: 'Ink sketch on lined paper featuring an expressive face, eye, and winged figure',
    aspect: 'portrait',
    title: null,
    medium: null,
    year: null,
    note: null,
  },
  {
    id: 'plate-02',
    plate: 'Plate 02',
    src: '/art/IMG_4550.jpg',
    alt: 'Architectural ink sketch of a multi-story building with arched doorways and stairs',
    aspect: 'portrait',
    title: null,
    medium: null,
    year: null,
    note: null,
  },
  {
    id: 'plate-03',
    plate: 'Plate 03',
    src: '/art/IMG_4551.jpg',
    alt: 'Side-profile ink portrait sketch with cross-hatched shading',
    aspect: 'portrait',
    title: null,
    medium: null,
    year: null,
    note: null,
  },
  {
    id: 'plate-04',
    plate: 'Plate 04',
    src: '/art/IMG_4559.jpg',
    alt: 'Ink character study of a hooded figure with intricate linework',
    aspect: 'tall',
    title: null,
    medium: null,
    year: null,
    note: null,
  },
];
