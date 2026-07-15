import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/utils";
import { revalidatePath } from "next/cache";

async function updateStatus(formData: FormData) {
  "use server";
  const orderId = formData.get("orderId") as string;
  const status = formData.get("status") as string;
  await prisma.order.update({ where: { id: orderId }, data: { status } });
  revalidatePath("/admin/orders");
}

export default async function AdminOrdersPage() {
  const orders = await prisma.order.findMany({
    include: {
      items: {
        include: {
          product: { select: { name: true, slug: true } },
        },
      },
    },
    orderBy: { createdAt: "desc" },
    take: 100,
  });

  return (
    <div>
      <h1 className="text-2xl font-bold">Commandes ({orders.length})</h1>

      <div className="mt-6 space-y-4">
        {orders.map((order) => (
          <div
            key={order.id}
            className="rounded-lg border bg-white dark:bg-zinc-900 dark:border-zinc-700 overflow-hidden"
          >
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b px-6 py-4 dark:border-zinc-700">
              <div>
                <p className="font-bold">{order.orderNumber}</p>
                <p className="text-xs text-mw-grey">
                  {new Date(order.createdAt).toLocaleDateString("fr-MA", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <form action={updateStatus} className="flex items-center gap-2">
                  <input type="hidden" name="orderId" value={order.id} />
                  <select
                    name="status"
                    defaultValue={order.status}
                    className="rounded-md border px-2 py-1 text-xs dark:border-zinc-700 dark:bg-zinc-800"
                  >
                    <option value="pending">En attente</option>
                    <option value="confirmed">Confirmée</option>
                    <option value="shipped">Expédiée</option>
                    <option value="delivered">Livrée</option>
                    <option value="cancelled">Annulée</option>
                  </select>
                  <button
                    type="submit"
                    className="rounded-md bg-mw-black px-3 py-1 text-xs font-medium text-white dark:bg-mw-white dark:text-mw-black"
                  >
                    Mettre à jour
                  </button>
                </form>
              </div>
            </div>

            {/* Customer */}
            <div className="px-6 py-4 md:flex md:justify-between">
              <div>
                <p className="font-medium">{order.customerName}</p>
                <p className="text-sm text-mw-grey">{order.customerPhone}</p>
                <p className="text-sm text-mw-grey">
                  {order.customerCity} — {order.customerAddr}
                </p>
                {order.notes && (
                  <p className="mt-1 text-xs text-mw-grey italic">
                    Note: {order.notes}
                  </p>
                )}
              </div>
              <div className="mt-2 text-right md:mt-0">
                {/* Items */}
                <div className="space-y-1 text-sm">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex justify-end gap-4">
                      <span className="text-mw-grey">
                        {item.product.name}
                        {item.size ? ` (${item.size})` : ""} ×{item.quantity}
                      </span>
                      <span className="font-medium">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-2 border-t pt-2 text-right font-bold dark:border-zinc-700">
                  <span className="text-xs text-mw-grey mr-2">Total</span>
                  {formatPrice(order.total)}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
