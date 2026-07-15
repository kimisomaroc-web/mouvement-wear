import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatPrice, getWhatsAppUrl, WHATSAPP_NUMBER } from "@/lib/utils";
import { getTranslations } from "next-intl/server";
import { ProductCardClient } from "@/components/product/add-to-cart-button";
import { ProductAddToCart } from "@/components/product/product-add-to-cart";
import { MessageCircle, Shield, Truck, RotateCcw, ChevronRight } from "lucide-react";

interface ProductPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateMetadata({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await prisma.product.findUnique({
    where: { slug },
    select: { name: true, metaTitle: true, metaDesc: true, description: true },
  });

  if (!product) return { title: "Not Found" };

  return {
    title: product.metaTitle || product.name,
    description: product.metaDesc || product.description.slice(0, 160),
    openGraph: {
      title: product.metaTitle || product.name,
      description: product.metaDesc || product.description.slice(0, 160),
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { locale, slug } = await params;
  const t = await getTranslations({ locale, namespace: "product" });

  const product = await prisma.product.findUnique({
    where: { slug },
    include: {
      brand: true,
      category: true,
      condition: true,
      images: { orderBy: { order: "asc" } },
      sizes: { include: { size: true } },
    },
  });

  if (!product || !product.published) notFound();

  const relatedProducts = await prisma.product.findMany({
    where: {
      published: true,
      id: { not: product.id },
      OR: [
        { brandId: product.brandId },
        { categoryId: product.categoryId },
      ],
    },
    include: {
      brand: { select: { name: true, slug: true } },
      images: { orderBy: { order: "asc" }, take: 1 },
      condition: { select: { name: true } },
    },
    take: 4,
  });

  const inquiryMsg = encodeURIComponent(
    `Bonjour, je suis intéressé par: ${product.name} (${formatPrice(product.price)})`
  );

  const hasSale = product.originalPrice && product.originalPrice > product.price;
  const discount = hasSale
    ? Math.round(((product.originalPrice! - product.price) / product.originalPrice!) * 100)
    : 0;

  // JSON-LD structured data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.images[0]?.url,
    brand: { "@type": "Brand", name: product.brand.name },
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "MAD",
      availability: product.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumb */}
      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <nav className="flex items-center gap-2 text-sm text-mw-grey">
          <Link href={`/${locale}`} className="hover:text-mw-black dark:hover:text-mw-white">
            Home
          </Link>
          <ChevronRight className="h-3 w-3" />
          <Link
            href={`/${locale}/products?category=${product.category.slug}`}
            className="hover:text-mw-black dark:hover:text-mw-white"
          >
            {product.category.name}
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-mw-black dark:text-mw-white">{product.name}</span>
        </nav>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Images */}
          <div className="space-y-4">
            <div className="relative aspect-square overflow-hidden rounded-lg bg-zinc-100 dark:bg-zinc-800">
              {product.images[0] ? (
                <Image
                  src={product.images[0].url}
                  alt={product.name}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-mw-grey">
                  No image
                </div>
              )}
            </div>
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {product.images.slice(1, 5).map((img) => (
                  <div
                    key={img.id}
                    className="relative aspect-square overflow-hidden rounded-md bg-zinc-100 dark:bg-zinc-800"
                  >
                    <Image
                      src={img.url}
                      alt={img.alt || product.name}
                      fill
                      className="object-cover"
                      sizes="25vw"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div>
            <p className="text-sm font-medium uppercase tracking-wider text-mw-accent">
              {product.brand.name}
            </p>
            <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              {product.name}
            </h1>

            {/* Price */}
            <div className="mt-4 flex items-baseline gap-3">
              <span className="text-2xl font-bold">{formatPrice(product.price)}</span>
              {hasSale && product.originalPrice && (
                <>
                  <span className="text-lg text-mw-grey line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                  <span className="rounded-full bg-red-100 px-2 py-0.5 text-xs font-bold text-red-700 dark:bg-red-900/30 dark:text-red-400">
                    -{discount}%
                  </span>
                </>
              )}
            </div>

            {/* Meta */}
            <div className="mt-4 flex flex-wrap gap-3">
              <span className="rounded-full border px-3 py-1 text-xs dark:border-zinc-700">
                {product.category.name}
              </span>
              {product.condition && (
                <span className="rounded-full border px-3 py-1 text-xs dark:border-zinc-700">
                  {product.condition.name}
                </span>
              )}
              {product.inStock ? (
                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-800 dark:bg-green-900/30 dark:text-green-400">
                  {t("inStock")}
                </span>
              ) : (
                <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-medium text-red-800 dark:bg-red-900/30 dark:text-red-400">
                  {t("outOfStock")}
                </span>
              )}
            </div>

            {/* Add to cart */}
            <div className="mt-8">
              <ProductAddToCart
                productId={product.id}
                name={product.name}
                slug={product.slug}
                price={product.price}
                image={product.images[0]?.url || "/placeholder.jpg"}
                sizes={product.sizes.map((s) => ({
                  id: s.size.id,
                  name: s.size.name,
                  stock: s.stock,
                }))}
                inStock={product.inStock}
              />
            </div>

            {/* WhatsApp inquiry */}
            <a
              href={getWhatsAppUrl(WHATSAPP_NUMBER, inquiryMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border-2 border-green-500 py-3 text-sm font-semibold text-green-600 transition-all hover:bg-green-50 dark:hover:bg-green-950"
            >
              <MessageCircle className="h-5 w-5" />
              {t("inquiry")}
            </a>

            {/* Trust badges */}
            <div className="mt-8 grid grid-cols-3 gap-4 border-t pt-8 dark:border-zinc-700">
              <div className="text-center">
                <Truck className="mx-auto h-5 w-5 text-mw-grey" />
                <p className="mt-1 text-xs text-mw-grey">Livraison rapide</p>
              </div>
              <div className="text-center">
                <Shield className="mx-auto h-5 w-5 text-mw-grey" />
                <p className="mt-1 text-xs text-mw-grey">Produits vérifiés</p>
              </div>
              <div className="text-center">
                <RotateCcw className="mx-auto h-5 w-5 text-mw-grey" />
                <p className="mt-1 text-xs text-mw-grey">Paiement à la livraison</p>
              </div>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="mt-16">
          <h2 className="text-xl font-bold">{t("description")}</h2>
          <div className="mt-4 max-w-3xl whitespace-pre-wrap text-mw-grey leading-relaxed">
            {product.description}
          </div>
        </div>

        {/* Tags */}
        {product.tags && product.tags.trim() && (
          <div className="mt-8 flex flex-wrap gap-2">
            <span className="text-sm text-mw-grey">{t("tags")}:</span>
            {product.tags.split(",").map((tag) => (
              <Link
                key={tag}
                href={`/${locale}/products?q=${tag.trim()}`}
                className="rounded-full bg-zinc-100 px-3 py-0.5 text-xs hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700"
              >
                {tag.trim()}
              </Link>
            ))}
          </div>
        )}

        {/* Related */}
        {relatedProducts.length > 0 && (
          <div className="mt-16 border-t pt-16 dark:border-zinc-700">
            <h2 className="text-xl font-bold">{t("relatedProducts")}</h2>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((p) => (
                <ProductCardClient key={p.id} product={p} locale={locale} />
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
