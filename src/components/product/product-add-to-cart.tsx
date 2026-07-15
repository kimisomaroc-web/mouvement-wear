"use client";

import { useState } from "react";
import { useCart } from "@/hooks/use-cart";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Minus, Plus } from "lucide-react";

interface Props {
  productId: string;
  name: string;
  slug: string;
  price: number;
  image: string;
  sizes: { id: string; name: string; stock: number }[];
  inStock: boolean;
}

export function ProductAddToCart({ productId, name, slug, price, image, sizes, inStock }: Props) {
  const { addItem } = useCart();
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    if (!selectedSize && sizes.length > 0) return;

    addItem({
      productId,
      size: sizes.length > 0 ? selectedSize : null,
      quantity,
      name,
      price,
      image,
      slug,
    });

    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="space-y-4">
      {/* Size selector */}
      {sizes.length > 0 && (
        <div>
          <p className="mb-2 text-sm font-medium">Taille</p>
          <div className="flex flex-wrap gap-2">
            {sizes.map((s) => (
              <button
                key={s.id}
                onClick={() => setSelectedSize(s.name)}
                disabled={s.stock <= 0}
                className={`rounded-md border px-4 py-2 text-sm font-medium transition-all ${
                  selectedSize === s.name
                    ? "border-mw-black bg-mw-black text-white dark:border-mw-white dark:bg-mw-white dark:text-mw-black"
                    : s.stock <= 0
                      ? "border-zinc-200 text-zinc-300 line-through cursor-not-allowed dark:border-zinc-700"
                      : "border-zinc-200 hover:border-mw-black dark:border-zinc-700 dark:hover:border-mw-white"
                }`}
              >
                {s.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Quantity */}
      <div>
        <p className="mb-2 text-sm font-medium">Quantité</p>
        <div className="inline-flex items-center rounded-md border dark:border-zinc-700">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="px-3 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            <Minus className="h-4 w-4" />
          </button>
          <span className="min-w-[3rem] text-center text-sm font-medium">
            {quantity}
          </span>
          <button
            onClick={() => setQuantity(quantity + 1)}
            className="px-3 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Add to cart button */}
      <Button
        size="lg"
        className="w-full gap-2"
        onClick={handleAdd}
        disabled={!inStock || (sizes.length > 0 && !selectedSize) || added}
      >
        <ShoppingBag className="h-5 w-5" />
        {added ? "Ajouté !" : "Ajouter au panier"}
      </Button>
    </div>
  );
}
