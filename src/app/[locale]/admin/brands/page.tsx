import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

async function addBrand(formData: FormData) {
  "use server";
  const name = formData.get("name") as string;
  if (!name) return;
  await prisma.brand.create({
    data: { name, slug: name.toLowerCase().replace(/\s+/g, "-") },
  });
  revalidatePath("/admin/brands");
}

async function deleteBrand(formData: FormData) {
  "use server";
  const id = formData.get("id") as string;
  await prisma.brand.delete({ where: { id } });
  revalidatePath("/admin/brands");
}

export default async function AdminBrandsPage() {
  const brands = await prisma.brand.findMany({
    orderBy: { order: "asc" },
    include: { _count: { select: { products: true } } },
  });

  const categories = await prisma.category.findMany({ orderBy: { name: "asc" } });
  const conditions = await prisma.condition.findMany({ orderBy: { order: "asc" } });
  const sizes = await prisma.size.findMany({ orderBy: { order: "asc" } });

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold">Marques & Catégories</h1>

      {/* Brands */}
      <div className="rounded-lg border bg-white p-6 dark:bg-zinc-900 dark:border-zinc-700">
        <h2 className="text-lg font-bold">Marques</h2>
        <form action={addBrand} className="mt-4 flex gap-2">
          <input
            name="name"
            type="text"
            required
            placeholder="Nom de la marque"
            className="flex-1 rounded-md border px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800"
          />
          <Button type="submit" size="sm">
            <Plus className="h-4 w-4 mr-1" /> Ajouter
          </Button>
        </form>
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
          {brands.map((brand) => (
            <div
              key={brand.id}
              className="flex items-center justify-between rounded-md border px-3 py-2 text-sm dark:border-zinc-700"
            >
              <div>
                <span className="font-medium">{brand.name}</span>
                <span className="ml-2 text-xs text-mw-grey">
                  ({brand._count.products})
                </span>
              </div>
              <form action={deleteBrand}>
                <input type="hidden" name="id" value={brand.id} />
                <button type="submit" className="text-red-400 hover:text-red-600">
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </form>
            </div>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div className="rounded-lg border bg-white p-6 dark:bg-zinc-900 dark:border-zinc-700">
        <h2 className="text-lg font-bold">Catégories</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {categories.map((c) => (
            <span
              key={c.id}
              className="rounded-full border px-3 py-1 text-sm dark:border-zinc-700"
            >
              {c.name}
            </span>
          ))}
        </div>
      </div>

      {/* Conditions */}
      <div className="rounded-lg border bg-white p-6 dark:bg-zinc-900 dark:border-zinc-700">
        <h2 className="text-lg font-bold">Conditions</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {conditions.map((c) => (
            <span
              key={c.id}
              className="rounded-full border px-3 py-1 text-sm dark:border-zinc-700"
            >
              {c.name}
            </span>
          ))}
        </div>
      </div>

      {/* Sizes */}
      <div className="rounded-lg border bg-white p-6 dark:bg-zinc-900 dark:border-zinc-700">
        <h2 className="text-lg font-bold">Tailles</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {sizes.map((s) => (
            <span
              key={s.id}
              className="rounded-full border px-3 py-1 text-sm dark:border-zinc-700"
            >
              {s.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
