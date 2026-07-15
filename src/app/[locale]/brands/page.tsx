import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { getTranslations } from "next-intl/server";

export default async function BrandsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  const brands = await prisma.brand.findMany({
    orderBy: { order: "asc" },
    include: {
      _count: { select: { products: { where: { published: true } } } },
    },
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold tracking-tight">Marques</h1>
      <p className="mt-2 text-mw-grey">
        Explorez notre catalogue par marque — streetwear européen, vintage et contemporain.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {brands.map((brand) => (
          <Link
            key={brand.id}
            href={`/${locale}/products?brand=${brand.slug}`}
            className="group rounded-lg border bg-white p-8 transition-all hover:border-mw-accent hover:shadow-lg dark:bg-zinc-900 dark:border-zinc-700 text-center"
          >
            <h2 className="text-xl font-bold tracking-tight uppercase">
              {brand.name}
            </h2>
            <p className="mt-2 text-sm text-mw-grey">
              {brand._count.products} produit{brand._count.products > 1 ? "s" : ""}
            </p>
            {brand.featured && (
              <span className="mt-3 inline-block rounded-full bg-mw-accent/10 px-3 py-0.5 text-xs font-medium text-mw-accent">
                En vedette
              </span>
            )}
            {brand.description && (
              <p className="mt-3 text-sm text-mw-grey line-clamp-2">
                {brand.description}
              </p>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}
