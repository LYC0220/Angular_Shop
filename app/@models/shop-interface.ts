export interface ShopInterface {
  id: number;
  name: string;
  price: number;
  imageUrl: string;
  rating: number;
  sell: number;
  category: string;
  types:string[];
}

export interface FilterOptions {
  type: string;
  sort: string;
  min: number;
  max: number;
}
