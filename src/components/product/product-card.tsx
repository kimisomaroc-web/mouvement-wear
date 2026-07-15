import Link from "next/link";
import Image from "next/image";
import { formatPrice, getWhatsAppUrl, WHATSAPP_NUMBER } from "@/lib/utils";
import { ShoppingBag, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    slug: string;
    price: number;
    originalPrice: number | null;
    brand: { name: string; slug: string };
    images: { url: string; alt: string | null }[];
    inStock: boolean;
    condition: { name: string } | null;
  };
  locale: string;
  onAddToCart?: () => void;
}

export function ProductCard({ product, locale, onAddToCart }: ProductCardProps) {
  const firstImage = product.images[0]?.url || null;
  const hasSale = product.originalPrice && product.originalPrice > product.price;

  const inquiryMsg = encodeURIComponent(
    `Bonjour, je suis intéressé par: ${product.name}`
  );

  return (
    <div className="group relative rounded-2xl border bg-white transition-all duration-300 hover:shadow-xl hover:-translate-y-1 dark:bg-zinc-900 dark:border-zinc-800 overflow-hidden">
      {/* Image */}
      <Link
        href={`/${locale}/products/${product.slug}`}
        className="relative block aspect-square overflow-hidden bg-gradient-to-br from-zinc-100 to-zinc-200 dark:from-zinc-800 dark:to-zinc-700"
      >
        {firstImage ? (
          <Image
            src={firstImage}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" unoptimized
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center p-6">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-white/60 dark:bg-zinc-600/40 flex items-center justify-center mb-2">
                <span className="text-2xl opacity-30">🏷️</span>
              </div>
              <div className="text-xs text-zinc-400 dark:text-zinc-500 font-medium">
                {product.brand.name}
              </div>
            </div>
          </div>
        )}
        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-1.5">
          {hasSale && (
            <span className="rounded-full bg-red-600 px-2.5 py-0.5 text-[10px] font-bold text-white tracking-wide">
              -{Math.round(((product.originalPrice! - product.price) / product.originalPrice!) * 100)}%
            </span>
          )}
          {product.condition && (
            <span className="rounded-full bg-white/90 backdrop-blur-sm px-2 py-0.5 text-[10px] font-medium text-zinc-700 dark:bg-zinc-800/90 dark:text-zinc-300">
              {product.condition.name}
            </span>
          )}
        </div>
        {!product.inStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/30 backdrop-blur-[1px]">
            <span className="rounded-xl bg-white/95 px-4 py-2 text-sm font-semibold text-zinc-800 shadow-lg">
              Épuisé
            </span>
          </div>
        )}
      </Link>

      {/* Info */}
      <div className="p-4">
        <p className="text-[11px] font-bold uppercase tracking-widest text-mw-accent mb-1">
          {product.brand.name}
        </p>
        <Link
          href={`/${locale}/products/${product.slug}`}
          className="block text-sm font-semibold leading-snug line-clamp-2 hover:text-mw-accent transition-colors"
        >
          {product.name}
        </Link>
        <div className="mt-3 flex items-center gap-2">
          <span className="text-lg font-bold">{formatPrice(product.price)}</span>
          {hasSale && product.originalPrice && (
            <span className="text-xs text-mw-grey line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="mt-4 flex gap-2">
          <Button
            size="sm"
            variant="outline"
            className="flex-1 rounded-xl gap-1.5 text-xs font-semibold h-9"
            onClick={onAddToCart}
            disabled={!product.inStock}
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            Panier
          </Button>
          <a
            href={getWhatsAppUrl(WHATSAPP_NUMBER, inquiryMsg)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-green-500 text-white hover:bg-green-600 transition-colors shrink-0"
            title="WhatsApp"
          >
            <MessageCircle className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
