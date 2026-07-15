"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/hooks/use-cart";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";
import { CheckCircle2, Loader2 } from "lucide-react";

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const router = useRouter();
  const t = useTranslations("checkout");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    city: "",
    address: "",
    notes: "",
  });

  useEffect(() => {
    if (items.length === 0 && !success) {
      router.push("/fr/cart");
    }
  }, [items, router, success]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: form.name,
          customerPhone: form.phone,
          customerEmail: form.email || undefined,
          customerCity: form.city,
          customerAddr: form.address,
          notes: form.notes || undefined,
          items: items.map((i) => ({
            productId: i.productId,
            size: i.size,
            quantity: i.quantity,
            price: i.price,
          })),
          subtotal,
          total: subtotal,
        }),
      });

      const data = await res.json();

      if (res.ok && data.orderNumber) {
        setSuccess(data.orderNumber);
        clearCart();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center sm:px-6">
        <CheckCircle2 className="mx-auto h-16 w-16 text-green-500" />
        <h1 className="mt-6 text-2xl font-bold">{t("success")}</h1>
        <p className="mt-2 text-mw-grey">{t("successMessage")}</p>
        <div className="mt-4 rounded-lg bg-zinc-100 p-4 dark:bg-zinc-800">
          <p className="text-sm text-mw-grey">{t("orderNumber")}</p>
          <p className="text-lg font-bold tracking-wider">{success}</p>
        </div>
        <Button
          className="mt-8"
          variant="outline"
          onClick={() => router.push("/fr")}
        >
          Retour à l&apos;accueil
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold">{t("title")}</h1>

      <form onSubmit={handleSubmit} className="mt-8 grid gap-8 lg:grid-cols-3">
        {/* Form */}
        <div className="space-y-6 lg:col-span-2">
          <div className="rounded-lg border bg-white p-6 dark:bg-zinc-900 dark:border-zinc-700">
            <h2 className="text-lg font-bold">{t("customerInfo")}</h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium mb-1">
                  {t("fullName")} *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-md border px-3 py-2 text-sm outline-none focus:border-mw-accent dark:border-zinc-700 dark:bg-zinc-800"
                  placeholder="Mohammed Alami"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">
                  {t("phone")} *
                </label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full rounded-md border px-3 py-2 text-sm outline-none focus:border-mw-accent dark:border-zinc-700 dark:bg-zinc-800"
                  placeholder="+212 6XX XXX XXX"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">{t("email")}</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-md border px-3 py-2 text-sm outline-none focus:border-mw-accent dark:border-zinc-700 dark:bg-zinc-800"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">
                  {t("city")} *
                </label>
                <input
                  type="text"
                  required
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  className="w-full rounded-md border px-3 py-2 text-sm outline-none focus:border-mw-accent dark:border-zinc-700 dark:bg-zinc-800"
                  placeholder="Casablanca"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium mb-1">
                  {t("address")} *
                </label>
                <input
                  type="text"
                  required
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  className="w-full rounded-md border px-3 py-2 text-sm outline-none focus:border-mw-accent dark:border-zinc-700 dark:bg-zinc-800"
                  placeholder="123 Rue Hassan II, Quartier Maârif"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium mb-1">{t("notes")}</label>
                <textarea
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  rows={3}
                  className="w-full rounded-md border px-3 py-2 text-sm outline-none focus:border-mw-accent dark:border-zinc-700 dark:bg-zinc-800"
                />
              </div>
            </div>
          </div>

          {/* Payment */}
          <div className="rounded-lg border bg-white p-6 dark:bg-zinc-900 dark:border-zinc-700">
            <h2 className="text-lg font-bold">{t("paymentMethod")}</h2>
            <div className="mt-3 rounded-md border-2 border-mw-accent bg-mw-accent/5 p-3 dark:border-mw-accent dark:bg-mw-accent/10">
              <p className="text-sm font-medium">{t("cod")}</p>
              <p className="text-xs text-mw-grey mt-1">
                Paiement en espèces à la réception de votre commande
              </p>
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="rounded-lg border bg-white p-6 h-fit dark:bg-zinc-900 dark:border-zinc-700">
          <h2 className="text-lg font-bold">{t("orderSummary")}</h2>
          <div className="mt-4 divide-y dark:divide-zinc-700">
            {items.map((item, i) => (
              <div key={i} className="flex justify-between py-2 text-sm">
                <div>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-xs text-mw-grey">
                    {item.size && `T: ${item.size} | `}Qté: {item.quantity}
                  </p>
                </div>
                <span className="font-medium">
                  {formatPrice(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-4 space-y-2 border-t pt-4 text-sm dark:border-zinc-700">
            <div className="flex justify-between">
              <span className="text-mw-grey">Sous-total</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between text-green-600">
              <span>Livraison</span>
              <span>Gratuite</span>
            </div>
            <div className="flex justify-between border-t pt-2 text-base font-bold dark:border-zinc-700">
              <span>Total</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
          </div>
          <Button
            type="submit"
            className="mt-6 w-full"
            size="lg"
            variant="accent"
            disabled={loading}
          >
            {loading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              t("placeOrder")
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
