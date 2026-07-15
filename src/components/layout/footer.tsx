import Link from "next/link";
import { useTranslations } from "next-intl";
import { Camera, ArrowUpRight } from "lucide-react";

export function Footer() {
  const t = useTranslations("footer");
  const tc = useTranslations("common");
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-white dark:bg-zinc-950 dark:border-zinc-800">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/fr" className="inline-block">
              <span className="text-2xl font-black tracking-tight">
                MOUVEMENT<span className="text-mw-accent">.</span>
              </span>
            </Link>
            <p className="mt-4 text-sm text-mw-grey max-w-xs leading-relaxed">
              {t("aboutText")}
            </p>
            <div className="mt-6 flex items-center gap-3">
              <Link
                href="https://instagram.com/mouvement_wear"
                target="_blank"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 px-4 py-2 text-sm font-medium text-mw-grey hover:text-mw-black hover:border-mw-black dark:border-zinc-700 dark:hover:text-mw-white dark:hover:border-zinc-500 transition-all"
              >
                <Camera className="h-4 w-4" />
                <span className="hidden sm:inline">@mouvement_wear</span>
                <ArrowUpRight className="h-3 w-3" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-widest text-mw-black dark:text-mw-white mb-4">
              {t("quickLinks")}
            </h4>
            <ul className="space-y-3">
              {[
                { href: "/fr", label: tc("home") },
                { href: "/fr/products", label: tc("shop") },
                { href: "/fr/brands", label: tc("brands") },
                { href: "/fr/cart", label: tc("cart") },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-mw-grey hover:text-mw-black dark:hover:text-mw-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-widest text-mw-black dark:text-mw-white mb-4">
              {t("customerService")}
            </h4>
            <ul className="space-y-3 text-sm text-mw-grey">
              <li>WhatsApp: +212 6 00 00 00 00</li>
              <li>Livraison: Partout au Maroc</li>
              <li>Paiement à la livraison</li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-mw-black dark:text-mw-white mb-4">
              Newsletter
            </h4>
            <p className="text-sm text-mw-grey mb-4">
              Restez informé des nouvelles arrivées et offres exclusives.
            </p>
            <form className="flex gap-2" action="#">
              <input
                type="email"
                placeholder="email@example.com"
                className="flex-1 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm outline-none focus:border-mw-accent focus:ring-2 focus:ring-mw-accent/10 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white transition-all"
              />
              <button
                type="submit"
                className="rounded-xl bg-mw-black px-5 py-2.5 text-sm font-semibold text-white hover:bg-zinc-800 transition-colors dark:bg-mw-white dark:text-mw-black dark:hover:bg-zinc-200"
              >
                OK
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="border-t border-zinc-100 dark:border-zinc-800">
        <div className="mx-auto max-w-7xl px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 sm:px-6 lg:px-8">
          <p className="text-xs text-mw-grey">
            &copy; {currentYear} Mouvement Wear. {t("rights")}
          </p>
          <div className="flex items-center gap-6">
            <Link href="/fr" className="text-xs text-mw-grey hover:text-mw-black dark:hover:text-mw-white transition-colors">
              {t("privacy")}
            </Link>
            <Link href="/fr" className="text-xs text-mw-grey hover:text-mw-black dark:hover:text-mw-white transition-colors">
              {t("terms")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
