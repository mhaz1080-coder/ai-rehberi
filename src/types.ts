export type Category = 'kodlama' | 'animasyon' | 'araştırma' | 'sohbet' | 'eğlence' | 'çeviri' | 'yazım' | 'görüntü' | 'ses' | 'video' | 'sunum';

export interface AIVersion {
  name: string;
  features: string[];
  price: string;
}

export interface AITool {
  id: string;
  name: string;
  categories: Category[];
  shortDescription: string;
  longDescription: string;
  isFreeAvailable: boolean;
  versions: AIVersion[];
  website: string;
}
