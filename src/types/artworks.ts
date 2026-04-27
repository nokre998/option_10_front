export interface Artist {
  id: number;
  name: string;
  bio?: string;
}

export interface Category {
  id: number;
  name: string;
}

export interface Artwork {
  id: number;
  title: string;
  description?: string;
  img_url: string;

  artist?: Artist;       
  categories: Category[];
  avg_rating: number;    
}
