import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const featured = searchParams.get("featured");
  const brand = searchParams.get("brand");
  const category = searchParams.get("category");
  const limit = parseInt(searchParams.get("limit") || "20");

  const where: any = { published: true };
  if (featured === "true") where.featured = true;
  if (brand) where.brand = { slug: brand };
  if (category) where.category = { slug: category };

  const products = await prisma.product.findMany({
    where,
    include: {
      brand: { select: { name: true, slug: true } },
      category: { select: { name: true, slug: true } },
      condition: { select: { name: true } },
      images: { orderBy: { order: "asc" }, take: 1 },
      sizes: { include: { size: { select: { name: true } } } },
    },
    orderBy: { createdAt: "desc" },
    take: Math.min(limit, 100),
  });

  return NextResponse.json(products);
}
