export type ElementCategory = "stunt" | "pyramid" | "basket";
export type ElementLevel = 1 | 2 | 3 | 4 | 5 | 6;

export interface CheerElement {
  id: string;
  title: string;
  englishTitle: string;
  level: ElementLevel;
  category: ElementCategory;
  descriptionFlyer: string;
  descriptionBase: string;
  safety: string;
  videoUrl?: string;
  videos?: string[];
  photos: string[];
  mainPhoto?: string;
}
