export type Product = Readonly<{
  id: number;
  name: string;
  description: string;
  price_cents: number;
  cost_cents: number;
  image_url: string;
  created_at: Date;
}>;
