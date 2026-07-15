import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { prisma } from "@/lib/prisma";
import { ProductCardClient } from "@/components/product/add-to-cart-button";
import { Button } from "@/components/ui/button";
import { ArrowRight, MoveRight, Shield, Truck, RotateCcw } from "lucide-react";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home" });
  const ct = await getTranslations({ locale, namespace: "common" });

  const featuredProducts = await prisma.product.findMany({
    where: { featured: true, published: true },
    include: {
      brand: { select: { name: true, slug: true } },
      images: { orderBy: { order: "asc" }, take: 1 },
      condition: { select: { name: true } },
    },
    take: 8,
  });

  const newArrivals = await prisma.product.findMany({
    where: { published: true },
    include: {
      brand: { select: { name: true, slug: true } },
      images: { orderBy: { order: "asc" }, take: 1 },
      condition: { select: { name: true } },
    },
    orderBy: { createdAt: "desc" },
    take: 8,
  });

  const brands = await prisma.brand.findMany({
    where: { featured: true },
    orderBy: { order: "asc" },
    take: 6,
  });

  return (
    <div>
      {/* ===== HERO SECTION ===== */}
      <section className="relative overflow-hidden bg-gradient-to-br from-mw-cream via-amber-50/20 to-orange-50/10 dark:from-zinc-900 dark:via-zinc-900 dark:to-zinc-800 py-28 sm:py-44">
        {/* Subtle geometry pattern */}
        <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.06]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
        {/* Gradient orbs */}
        <div className="absolute top-20 right-10 w-[500px] h-[500px] bg-gradient-to-bl from-mw-accent/25 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[350px] h-[350px] bg-gradient-to-tr from-mw-olive/10 to-transparent rounded-full blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          {/* Pill badge */}
          <div className="mb-10 inline-flex items-center justify-center">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-mw-accent bg-mw-accent/10 border border-mw-accent/20 px-5 py-2 rounded-full">
              {locale === "ar" ? "ستريت وير أوروبي منسق" : "Curated European Streetwear"}
            </span>
          </div>

          <h1 className="text-5xl font-black tracking-tight sm:text-7xl lg:text-8xl leading-[0.9]">
            MOUVEMENT
            <br />
            <span className="text-mw-accent">WEAR</span>
          </h1>

          <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-mw-grey sm:text-xl">
            {t("heroSub")}
          </p>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <Link href={`/${locale}/products`}>
              <Button size="lg" className="gap-2 px-8 py-6 text-base font-semibold rounded-full">
                {ct("shop")}
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <Link href={`/${locale}/brands`}>
              <Button size="lg" variant="outline" className="px-8 py-6 text-base rounded-full">
                {ct("brands")}
              </Button>
            </Link>
          </div>

          {/* Stats row */}
          <div className="mt-20 flex items-center justify-center gap-12 sm:gap-20">
            {[
              { value: "8+", label: locale === "ar" ? "ماركة" : "Marques" },
              { value: "200+", label: locale === "ar" ? "منتج" : "Produits" },
              { value: "100%", label: locale === "ar" ? "أصلي" : "Authentique" },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-3xl font-extrabold sm:text-4xl">{stat.value}</p>
                <p className="mt-1 text-xs font-medium text-mw-grey uppercase tracking-wider">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TRUST BAR ===== */}
      <section className="border-y bg-white dark:bg-zinc-950 dark:border-zinc-800">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-16">
            {[
              { icon: Truck, text: locale === "ar" ? "توصيل سريع" : "Livraison rapide" },
              { icon: Shield, text: locale === "ar" ? "منتجات أصلية" : "Produits authentiques" },
              { icon: RotateCcw, text: locale === "ar" ? "الدفع عند الاستلام" : "Paiement à la livraison" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 text-sm font-medium text-mw-grey">
                <item.icon className="h-5 w-5 text-mw-accent" />
                {item.text}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURED PRODUCTS ===== */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-mw-accent">
                {locale === "ar" ? "مختارات" : "Sélection"}
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                {t("featuredProducts")}
              </h2>
            </div>
            <Link
              href={`/${locale}/products`}
              className="hidden sm:flex items-center gap-2 text-sm font-semibold text-mw-accent hover:text-mw-accent/80 transition-colors group"
            >
              {ct("viewAll")}
              <MoveRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {featuredProducts.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredProducts.map((p) => (
                <ProductCardClient key={p.id} product={p} locale={locale} />
              ))}
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="rounded-xl border bg-white dark:bg-zinc-900 dark:border-zinc-700 overflow-hidden">
                  <div className="aspect-square bg-gradient-to-br from-zinc-100 to-zinc-200 dark:from-zinc-800 dark:to-zinc-700 flex items-center justify-center">
                    <div className="text-center p-6">
                      <div className="w-16 h-16 mx-auto rounded-2xl bg-white/60 dark:bg-zinc-600/40 flex items-center justify-center mb-3">
                        <div className="w-8 h-8 rounded bg-mw-accent/20" />
                      </div>
                      <div className="h-3 w-20 bg-zinc-300 dark:bg-zinc-600 rounded mx-auto mb-2" />
                      <div className="h-3 w-28 bg-zinc-200 dark:bg-zinc-700 rounded mx-auto" />
                    </div>
                  </div>
                  <div className="p-4 space-y-2">
                    <div className="h-3 w-16 bg-mw-accent/30 rounded" />
                    <div className="h-4 w-full bg-zinc-200 dark:bg-zinc-700 rounded" />
                    <div className="h-4 w-1/2 bg-zinc-100 dark:bg-zinc-800 rounded" />
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="mt-10 text-center sm:hidden">
            <Link href={`/${locale}/products`}>
              <Button variant="outline" className="rounded-full">{ct("viewAll")}</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== BRAND MARQUEE ===== */}
      <section className="bg-mw-black py-14 overflow-hidden dark:bg-zinc-950">
        <div className="flex animate-[scroll_30s_linear_infinite] gap-12 whitespace-nowrap">
          {["ELLESSE", "CP COMPANY", "THE NORTH FACE", "FRED PERRY", "ADIDAS", "DIADORA", "LONSDALE", "CHAMPION"].map((brand, i) => (
            <span
              key={`${brand}-${i}`}
              className="text-2xl font-black tracking-wider text-white/25 hover:text-white/60 transition-colors cursor-default select-none sm:text-3xl"
            >
              {brand}
            </span>
          ))}
        </div>
      </section>

      {/* ===== SHOP BY BRAND ===== */}
      {brands.length > 0 && (
        <section className="py-20 sm:py-28 bg-mw-cream dark:bg-zinc-900/50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-mw-accent">
              {locale === "ar" ? "حسب الماركة" : "Par marque"}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              {t("shopByBrand")}
            </h2>
            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {brands.map((brand, idx) => {
                const colors = [
                  "from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900",
                  "from-amber-50 to-amber-100 dark:from-amber-950 dark:to-amber-900",
                  "from-green-50 to-green-100 dark:from-green-950 dark:to-green-900",
                  "from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900",
                  "from-rose-50 to-rose-100 dark:from-rose-950 dark:to-rose-900",
                  "from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800",
                ];
                return (
                  <Link
                    key={brand.id}
                    href={`/${locale}/products?brand=${brand.slug}`}
                    className="group relative flex aspect-square items-center justify-center rounded-2xl overflow-hidden border border-transparent hover:border-mw-accent/30 transition-all hover:shadow-xl hover:-translate-y-1"
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br ${colors[idx % colors.length]}`} />
                    <span className="relative text-sm font-bold uppercase tracking-wider text-center px-2 group-hover:scale-110 transition-transform">
                      {brand.name}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ===== NEW ARRIVALS ===== */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-mw-accent">
                {locale === "ar" ? "وصل حديثاً" : "Nouveau"}
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                {t("newArrivals")}
              </h2>
            </div>
            <Link
              href={`/${locale}/products`}
              className="hidden sm:flex items-center gap-2 text-sm font-semibold text-mw-accent hover:text-mw-accent/80 transition-colors group"
            >
              {ct("viewAll")}
              <MoveRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {newArrivals.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {newArrivals.map((p) => (
                <ProductCardClient key={p.id} product={p} locale={locale} />
              ))}
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="rounded-xl border bg-white dark:bg-zinc-900 dark:border-zinc-700 overflow-hidden animate-pulse">
                  <div className="aspect-square bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
                    <div className="text-4xl text-zinc-300 dark:text-zinc-600">📦</div>
                  </div>
                  <div className="p-4 space-y-2">
                    <div className="h-3 w-16 bg-mw-accent/20 rounded" />
                    <div className="h-4 w-full bg-zinc-100 dark:bg-zinc-800 rounded" />
                    <div className="h-4 w-1/2 bg-zinc-100 dark:bg-zinc-800 rounded" />
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="mt-10 text-center sm:hidden">
            <Link href={`/${locale}/products`}>
              <Button variant="outline" className="rounded-full">{ct("viewAll")}</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== CTA / NEWSLETTER ===== */}
      <section className="py-20 sm:py-28 bg-gradient-to-r from-mw-black to-zinc-800 dark:from-zinc-950 dark:to-zinc-900">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">{t("newsletter")}</h2>
          <p className="mt-3 text-zinc-400">{t("newsletterSub")}</p>
          <form className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto" action="#">
            <input
              type="email"
              placeholder="email@example.com"
              className="flex-1 rounded-full border-0 bg-white/10 px-6 py-3.5 text-sm text-white placeholder:text-zinc-500 outline-none focus:ring-2 focus:ring-mw-accent"
              required
            />
            <Button type="submit" variant="accent" className="rounded-full px-8">
              {t("subscribe")}
            </Button>
          </form>
        </div>
      </section>
    </div>
  );
}
