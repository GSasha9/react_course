const BASE_URL = 'https://fakestoreapi.com/products';

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
}

export async function getProducts() {
  const url = new URL(BASE_URL);

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error('Characters not found');
  }

  const data = (await response.json()) as Product[];

  if (!data) {
    throw new Error('Data not found');
  }

  console.log(data);

  return data;
}
