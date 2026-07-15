const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding Mouvement Wear database...");

  // Create admin
  const hashedPassword = await bcrypt.hash("admin123", 10);
  await prisma.admin.upsert({
    where: { email: "admin@mouvement.ma" },
    update: {},
    create: {
      email: "admin@mouvement.ma",
      name: "Admin",
      password: hashedPassword,
      role: "superadmin",
    },
  });
  console.log("✅ Admin created");

  // Brands
  const brandData = [
    { name: "Ellesse", slug: "ellesse", order: 1, featured: true },
    { name: "CP Company", slug: "cp-company", order: 2, featured: true },
    { name: "The North Face", slug: "the-north-face", order: 3, featured: true },
    { name: "Fred Perry", slug: "fred-perry", order: 4, featured: true },
    { name: "Adidas", slug: "adidas", order: 5, featured: true },
    { name: "Diadora", slug: "diadora", order: 6, featured: true },
    { name: "Lonsdale", slug: "lonsdale", order: 7, featured: false },
    { name: "Champion", slug: "champion", order: 8, featured: false },
  ];

  for (const b of brandData) {
    await prisma.brand.upsert({
      where: { slug: b.slug },
      update: {},
      create: b,
    });
  }
  console.log("✅ Brands created");

  // Categories
  const catData = [
    { name: "Tops & Vestes", slug: "tops-vestes", order: 1 },
    { name: "Pantalons", slug: "pantalons", order: 2 },
    { name: "Shorts", slug: "shorts", order: 3 },
    { name: "Chaussures", slug: "chaussures", order: 4 },
    { name: "Accessoires", slug: "accessoires", order: 5 },
    { name: "Polos & Chemises", slug: "polos-chemises", order: 6 },
    { name: "T-Shirts", slug: "t-shirts", order: 7 },
  ];

  for (const c of catData) {
    await prisma.category.upsert({
      where: { slug: c.slug },
      update: {},
      create: c,
    });
  }
  console.log("✅ Categories created");

  // Conditions
  const condData = [
    { name: "Deadstock", slug: "deadstock", order: 1 },
    { name: "New With Tags", slug: "new-with-tags", order: 2 },
    { name: "Like New", slug: "like-new", order: 3 },
    { name: "Très bon état", slug: "tres-bon-etat", order: 4 },
    { name: "Bon état", slug: "bon-etat", order: 5 },
  ];

  for (const c of condData) {
    await prisma.condition.upsert({
      where: { slug: c.slug },
      update: {},
      create: c,
    });
  }
  console.log("✅ Conditions created");

  // Sizes
  const sizes = ["XS", "S", "M", "L", "XL", "XXL", "Taille unique"];
  for (let i = 0; i < sizes.length; i++) {
    await prisma.size.upsert({
      where: { name: sizes[i] },
      update: {},
      create: { name: sizes[i], order: i },
    });
  }
  console.log("✅ Sizes created");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
