"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { Input } from "postcss";

async function updateSetting(formData: FormData) {
  "use server";
  const id = formData.get("id") as string;
  const value = formData.get("value") as string;
  await prisma.setting.upsert({
    where: { id },
    update: { value },
    create: { id, value },
  });
  revalidatePath("/admin/settings");
}

export default async function AdminSettingsPage() {
  const phoneSetting = await prisma.setting.findUnique({
    where: { id: "whatsapp" },
  });

  return (
    <div>
      <h1 className="text-2xl font-bold">Paramètres</h1>
      <div className="mt-6 max-w-xl space-y-6">
        {/* WhatsApp */}
        <div className="rounded-lg border bg-white p-6 dark:bg-zinc-900 dark:border-zinc-700">
          <h2 className="font-bold">Numéro WhatsApp</h2>
          <p className="mt-1 text-sm text-mw-grey">
            Numéro utilisé pour le bouton d&apos;inquiry WhatsApp.
          </p>
          <form action={updateSetting} className="mt-4 flex gap-2">
            <input type="hidden" name="id" value="whatsapp" />
            <input
              name="value"
              type="text"
              defaultValue={phoneSetting?.value || "212600000000"}
              className="flex-1 rounded-md border px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800"
              placeholder="2126XXXXXXXX"
            />
            <button
              type="submit"
              className="rounded-md bg-mw-black px-4 py-2 text-sm font-medium text-white dark:bg-mw-white dark:text-mw-black"
            >
              Enregistrer
            </button>
          </form>
        </div>

        {/* About */}
        <div className="rounded-lg border bg-white p-6 dark:bg-zinc-900 dark:border-zinc-700">
          <h2 className="font-bold">Changer le mot de passe admin</h2>
          <p className="mt-1 text-sm text-mw-grey">
            Utilisez le terminal: npx prisma studio pour éditer directement.
          </p>
        </div>
      </div>
    </div>
  );
}
