export const PRODUCT_IMAGES: Record<string, string> = {
  "x-burger": "/images/x-burger.jpg",
  "x-salada": "/images/x-salada.jpg",
  "x-bacon": "/images/x-bacon.jpg",
  refrigerante: "/images/refrigerante.jpg",
  suco: "/images/suco.jpg",
  agua: "/images/agua.jpg",
};

export const CATEGORIES = [
  { id: "todas", label: "Todas" },
  { id: "lanches", label: "Lanches" },
  { id: "bebidas", label: "Bebidas" },
] as const;
export type CategoryFilter = (typeof CATEGORIES)[number]["id"];
