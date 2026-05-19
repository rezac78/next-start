"use client";

import { translations } from "@/lib/i18n/i18n";
import { useLangStore } from "@/store/useLangStore";

export default function HomePage() {
        const { lang, toggleLang } = useLangStore();
        const t = translations[lang].dashboard;

        return (
                <section className="bg-primary text-primary-foreground w-full max-w-xl rounded-lg p-10 shadow-lg">
                        <h1 className="text-4xl font-bold mb-4">
                                {t.title}
                        </h1>

                        <p className="text-lg opacity-90 mb-8">
                                {t.welcome}
                        </p>

                        <button
                                onClick={toggleLang}
                                className="inline-flex items-center justify-center rounded-md bg-primary-foreground px-6 py-3 text-base font-medium text-primary transition hover:opacity-90"
                        >
                                {lang === "fa" ? "Switch to English" : "تغییر به فارسی"}
                        </button>
                </section>
        );
}
