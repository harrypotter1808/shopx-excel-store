export type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
  category: string;
};

export const products: Product[] = [
  {
    id: 1,
    name: "Minimalist Sneakers",
    price: 79.99,
    image:
      "https://images.unsplash.com/photo-1528701800489-20be9c1b44cb?auto=format&fit=crop&w=900&q=80",
    description: "Lightweight knit sneakers designed for everyday comfort.",
    category: "Footwear",
  },
  {
    id: 2,
    name: "Classic Hoodie",
    price: 54.99,
    image:
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80",
    description: "Soft cotton fleece hoodie with a relaxed fit and clean lines.",
    category: "Apparel",
  },
  {
    id: 3,
    name: "Modern Backpack",
    price: 69.99,
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
    description: "Versatile backpack with padded laptop sleeve and smart pockets.",
    category: "Accessories",
  },
  {
    id: 4,
    name: "Everyday Watch",
    price: 129.0,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
    description: "Minimal watch with stainless steel case and vegan leather strap.",
    category: "Accessories",
  },
  {
    id: 5,
    name: "Wireless Earbuds",
    price: 99.5,
    image:
      "https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&w=900&q=80",
    description: "True wireless earbuds with active noise canceling and 24h playtime.",
    category: "Tech",
  },
  {
    id: 6,
    name: "Canvas Tote",
    price: 32.0,
    image:
      "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=900&q=80",
    description: "Durable canvas tote for daily errands and weekend getaways.",
    category: "Bags",
  },
];
