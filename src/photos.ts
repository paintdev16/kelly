import { story } from './story'

const illustrations = ['/aurora.svg', '/ocaso.svg', '/noche.svg']

export const photos = illustrations.map((src, index) => ({
  src,
  alt: story.photoAlts[index],
  caption: story.captions[index],
}))
