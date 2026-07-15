import { prisma } from "@/lib/prisma";
import { ProductCardClient } from "@/components/product/add-to-cart-button";
import { getTranslations } from "next-intl/server";
import Link from "next/link";

interface ProductsPageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ brand?: string; category?: string; condition?: string; q?: string }>;
}

export default async function ProductsPage({ params, searchParams }: ProductsPageProps) {
  const { locale } = await params;
  const filters = await searchParams;
  const t = await getTranslations({ locale, namespace: "common" });

  const where: any = { published: true };

  if (filters.brand) where.brand = { slug: filters.brand };
  if (filters.category) where.category = { slug: filters.category };
  if (filters.condition) where.condition = { slug: filters.condition };
  if (filters.q) {
    where.OR = [
      { name: { contains: filters.q } },
      { description: { contains: filters.q } },
      { brand: { name: { contains: filters.q } } },
    ];
  }

  const [products, brands, categories, conditions] = await Promise.all([
    prisma.product.findMany({
      where,
      include: {
        brand: { select: { name: true, slug: true } },
        images: { orderBy: { order: "asc" }, take: 1 },
        condition: { select: { name: true, slug: true } },
      },
      orderBy: { createdAt: "desc" },
      take: 40,
    }),
    prisma.brand.findMany({ orderBy: { name: "asc" } }),
    prisma.category.findMany({ orderBy: { name: "asc" } }),
    prisma.condition.findMany({ orderBy: { order: "asc" } }),
  ]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-8 lg:flex-row">
        {/* Filters sidebar */}
        <aside className="w-full shrink-0 lg:w-64">
          <div className="space-y-6 rounded-lg border bg-white p-4 dark:bg-zinc-900 dark:border-zinc-700">
            <h3 className="font-semibold">Filtres</h3>

            {filters.q || filters.brand || filters.category || filters.condition ? (
              <Link
                href={`/${locale}/products`}
                className="text-sm text-mw-accent hover:underline"
              >
                Réinitialiser les filtres
              </Link>
            ) : null}

            {/* Brand filter */}
            <div>
              <h4 className="mb-2 text-sm font-medium text-mw-grey">Marque</h4>
              <div className="space-y-1 max-h-48 overflow-y-auto">
                {brands.map((b) => (
                  <Link
                    key={b.id}
                    href={`/${locale}/products?brand=${b.slug}`}
                    className={`block rounded px-2 py-1 text-sm transition-colors ${
                      filters.brand === b.slug
                        ? "bg-mw-accent/10 text-mw-accent font-medium"
                        : "hover:bg-zinc-100 dark:hover:bg-zinc-800"
                    }`}
                  >
                    {b.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Category filter */}
            <div>
              <h4 className="mb-2 text-sm font-medium text-mw-grey">Catégorie</h4>
              <div className="space-y-1">
                {categories.map((c) => (
                  <Link
                    key={c.id}
                    href={`/${locale}/products?category=${c.slug}`}
                    className={`block rounded px-2 py-1 text-sm transition-colors ${
                      filters.category === c.slug
                        ? "bg-mw-accent/10 text-mw-accent font-medium"
                        : "hover:bg-zinc-100 dark:hover:bg-zinc-800"
                    }`}
                  >
                    {c.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Condition filter */}
            <div>
              <h4 className="mb-2 text-sm font-medium text-mw-grey">État</h4>
              <div className="space-y-1">
                {conditions.map((c) => (
                  <Link
                    key={c.id}
                    href={`/${locale}/products?condition=${c.slug}`}
                    className={`block rounded px-2 py-1 text-sm transition-colors ${
                      filters.condition === c.slug
                        ? "bg-mw-accent/10 text-mw-accent font-medium"
                        : "hover:bg-zinc-100 dark:hover:bg-zinc-800"
                    }`}
                  >
                    {c.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Products grid */}
        <div className="flex-1">
          {filters.q && (
            <p className="mb-4 text-sm text-mw-grey">
              {locale === "ar" ? "نتائج البحث عن" : "Résultats pour"}: &ldquo;{filters.q}&rdquo;
            </p>
          )}

          {products.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <p className="text-lg font-medium text-mw-grey">{t("noResults")}</p>
              <Link href={`/${locale}/products`} className="mt-4 text-mw-accent hover:underline">
                {t("viewAll")}
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((p) => (
                <ProductCardClient key={p.id} product={p} locale={locale} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
