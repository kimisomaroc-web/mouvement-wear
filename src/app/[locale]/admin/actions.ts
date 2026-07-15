"use server";

import { prisma } from "@/lib/prisma";

export async function getDashboardStats() {
  const [
    totalProducts,
    totalOrders,
    totalRevenue,
    recentOrders,
    orderCounts,
  ] = await Promise.all([
    prisma.product.count({ where: { published: true } }),
    prisma.order.count(),
    prisma.order.aggregate({ _sum: { total: true } }),
    prisma.order.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      include: { items: true },
    }),
    Promise.all([
      prisma.order.count({ where: { status: "pending" } }),
      prisma.order.count({ where: { status: "confirmed" } }),
      prisma.order.count({ where: { status: "shipped" } }),
      prisma.order.count({ where: { status: "delivered" } }),
    ]),
  ]);

  return {
    totalProducts,
    totalOrders,
    totalRevenue: totalRevenue._sum.total || 0,
    recentOrders,
    pendingOrders: orderCounts[0],
    confirmedOrders: orderCounts[1],
    shippedOrders: orderCounts[2],
    deliveredOrders: orderCounts[3],
  };
}
