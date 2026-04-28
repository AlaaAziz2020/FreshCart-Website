export interface wishlistI {
  _id: string;
  title: string;
  imageCover: string;
  price: number;
  category: {
    name: string;
  };
}