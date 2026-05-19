import { create } from "zustand";

export type Lang = "fa" | "en";

interface LangState {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
}

export const useLangStore = create<LangState>((set) => ({
  lang: "fa",
  setLang: (lang) => set({ lang }),
  toggleLang: () =>
    set((state) => ({
      lang: state.lang === "fa" ? "en" : "fa",
    })),
}));
