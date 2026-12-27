export interface Book {
  id: number;
  title: string;
  author: string;
  category: string;
  isbn: string;
  publishedYear: number;
  description: string;
  coverImage: string;
  available: boolean;
  rating: number | null;
}