export type Product = {
  id: number;
  url: string;
  title: string;
  description: string;
  longDescription?: string;
};
export interface FavoriteButtonProps {
  productId: number;
}
