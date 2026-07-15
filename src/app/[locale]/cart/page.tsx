"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/hooks/use-cart";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";
import { Trash2, Minus, Plus, ShoppingBag, ArrowLeft } from "lucide-react";

export default function CartPage() {
  const { items, itemCount, subtotal, removeItem, updateQuantity } = useCart();
  const t = useTranslations("cart");

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <ShoppingBag className="mx-auto h-16 w-16 text-mw-grey" />
        <h1 className="mt-6 text-2xl font-bold">{t("title")}</h1>
        <p className="mt-2 text-mw-grey">{t("empty")}</p>
        <Link href="/fr/products">
          <Button className="mt-8 gap-2" variant="accent">
            <ArrowLeft className="h-4 w-4" />
            {t("startShopping")}
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold">{t("title")}</h1>

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        {/* Cart items */}
        <div className="space-y-4 lg:col-span-2">
          {items.map((item) => (
            <div
              key={`${item.productId}-${item.size}`}
              className="flex gap-4 rounded-lg border bg-white p-4 dark:bg-zinc-900 dark:border-zinc-700"
            >
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-md bg-zinc-100 dark:bg-zinc-800">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                  sizes="96px"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between">
                <div>
                  <Link
                    href={`/fr/products/${item.slug}`}
                    className="text-sm font-medium hover:text-mw-accent line-clamp-1"
                  >
                    {item.name}
                  </Link>
                  {item.size && (
                    <p className="mt-1 text-xs text-mw-grey">
                      Taille: {item.size}
                    </p>
                  )}
                  <p className="text-sm font-bold">{formatPrice(item.price)}</p>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center rounded border dark:border-zinc-700">
                    <button
                      onClick={() =>
                        updateQuantity(item.productId, item.size, item.quantity - 1)
                      }
                      className="px-2 py-1 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="min-w-[2rem] text-center text-xs font-medium">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        updateQuantity(item.productId, item.size, item.quantity + 1)
                      }
                      className="px-2 py-1 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                  <button
                    onClick={() => removeItem(item.productId, item.size)}
                    className="text-red-500 hover:text-red-700 p-1"
                    title={t("remove")}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="rounded-lg border bg-white p-6 h-fit dark:bg-zinc-900 dark:border-zinc-700">
          <h2 className="text-lg font-bold">Récapitulatif</h2>
          <div className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-mw-grey">{t("subtotal")} ({itemCount} articles)</span>
              <span className="font-semibold">{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between text-green-600">
              <span>{t("shipping")}</span>
              <span>{t("free")}</span>
            </div>
            <div className="border-t pt-3 dark:border-zinc-700">
              <div className="flex justify-between text-base font-bold">
                <span>{t("total")}</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
            </div>
          </div>
          <Link href="/fr/checkout">
            <Button className="mt-6 w-full" size="lg" variant="accent">
              {t("proceedToCheckout")}
            </Button>
          </Link>
          <Link
            href="/fr/products"
            className="mt-4 flex items-center justify-center gap-1 text-sm text-mw-grey hover:text-mw-accent"
          >
            <ArrowLeft className="h-3 w-3" />
            Continuer mes achats
          </Link>
        </div>
      </div>
    </div>
  );
}
