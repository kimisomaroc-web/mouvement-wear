import { getDashboardStats } from "../actions";
import { formatPrice } from "@/lib/utils";
import Link from "next/link";
import {
  Package,
  ShoppingBag,
  DollarSign,
  TrendingUp,
  Clock,
  CheckCircle,
  Truck,
  PackageCheck,
} from "lucide-react";

export default async function AdminDashboardPage() {
  const stats = await getDashboardStats();

  const cards = [
    {
      label: "Produits",
      value: stats.totalProducts,
      icon: Package,
      color: "text-blue-600 bg-blue-50 dark:bg-blue-950",
    },
    {
      label: "Commandes",
      value: stats.totalOrders,
      icon: ShoppingBag,
      color: "text-purple-600 bg-purple-50 dark:bg-purple-950",
    },
    {
      label: "CA Total",
      value: formatPrice(stats.totalRevenue),
      icon: DollarSign,
      color: "text-green-600 bg-green-50 dark:bg-green-950",
    },
    {
      label: "En attente",
      value: stats.pendingOrders,
      icon: Clock,
      color: "text-orange-600 bg-orange-50 dark:bg-orange-950",
    },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold">Tableau de bord</h1>

      {/* Stats grid */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <div
            key={card.label}
            className="rounded-lg border bg-white p-6 dark:bg-zinc-900 dark:border-zinc-700"
          >
            <div className="flex items-center gap-4">
              <div className={`rounded-lg p-3 ${card.color}`}>
                <card.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-mw-grey">{card.label}</p>
                <p className="text-xl font-bold">{card.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Order status */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-4">
        {[
          { label: "En attente", value: stats.pendingOrders, icon: Clock, color: "text-orange-500" },
          { label: "Confirmées", value: stats.confirmedOrders, icon: CheckCircle, color: "text-blue-500" },
          { label: "Expédiées", value: stats.shippedOrders, icon: Truck, color: "text-purple-500" },
          { label: "Livrées", value: stats.deliveredOrders, icon: PackageCheck, color: "text-green-500" },
        ].map((s, i) => (
          <div
            key={i}
            className="rounded-lg border bg-white p-4 text-center dark:bg-zinc-900 dark:border-zinc-700"
          >
            <s.icon className={`mx-auto h-5 w-5 ${s.color}`} />
            <p className="mt-2 text-2xl font-bold">{s.value}</p>
            <p className="text-xs text-mw-grey">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Recent orders */}
      <div className="mt-8">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold">Commandes récentes</h2>
          <Link
            href="/fr/admin/orders"
            className="text-sm text-mw-accent hover:underline"
          >
            Voir tout →
          </Link>
        </div>
        <div className="mt-4 overflow-x-auto rounded-lg border bg-white dark:bg-zinc-900 dark:border-zinc-700">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800">
                <th className="px-4 py-3 text-left font-medium">N°</th>
                <th className="px-4 py-3 text-left font-medium">Client</th>
                <th className="px-4 py-3 text-left font-medium">Total</th>
                <th className="px-4 py-3 text-left font-medium">Statut</th>
                <th className="px-4 py-3 text-left font-medium">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y dark:divide-zinc-700">
              {stats.recentOrders.map((order) => (
                <tr key={order.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800">
                  <td className="px-4 py-3 font-medium">{order.orderNumber}</td>
                  <td className="px-4 py-3">{order.customerName}</td>
                  <td className="px-4 py-3 font-medium">
                    {formatPrice(order.total)}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${
                        order.status === "pending"
                          ? "bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-400"
                          : order.status === "delivered"
                            ? "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400"
                            : "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-400"
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-mw-grey">
                    {new Date(order.createdAt).toLocaleDateString("fr-MA")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
