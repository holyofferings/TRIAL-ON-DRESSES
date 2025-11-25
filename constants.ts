import { DressColor, DressOption } from './types';

export const DRESS_OPTIONS: DressOption[] = [
  {
    id: DressColor.BLUE,
    name: "Blue Floral Kurta Set",
    imageSrc: "/images/blue-dress.jpg", 
    description: "A breezy blue sleeveless kurta with pink floral prints, matching wide-leg pants, and a dupatta.",
    promptDescription: "a sleeveless blue knee-length kurta set with a pink and light blue floral pattern, matching blue wide-leg palazzo pants, and a matching blue dupatta scarf draped over the shoulder. Indian ethnic wear style."
  },
  {
    id: DressColor.RED,
    name: "Red Floral Suit Set",
    imageSrc: "/images/red-dress.jpg",
    description: "A vibrant red sleeveless suit featuring large dark floral motifs and solid red pants.",
    promptDescription: "a sleeveless red kurta tunic with large dark red and black floral print, solid red palazzo pants, and a matching floral red chiffon dupatta scarf. High-fashion ethnic wear."
  },
  {
    id: DressColor.YELLOW,
    name: "Yellow Daisy Anarkali",
    imageSrc: "/images/yellow-dress.jpg",
    description: "A radiant yellow floor-length Anarkali dress with delicate daisy patterns.",
    promptDescription: "a sleeveless yellow and white floor-length Anarkali dress with a small yellow daisy floral print, and a matching white dupatta with yellow borders. Elegant summer ethnic wear."
  }
];