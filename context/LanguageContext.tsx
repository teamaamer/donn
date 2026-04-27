"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type Lang = "en" | "he";

const translations = {
  en: {
    nav_home: "Home",
    nav_products: "Products",
    nav_cart: "Cart",
    hero_tag: "Premium Grooming Essentials",
    hero_heading: "What's Your Style",
    hero_cta: "Shop Now",
    collection_label: "The Collection",
    collection_title: "Premium Grooming Essentials",
    footer_copy: "All Rights Reserved.",
    // Categories
    cat_Hair_Styling: "Hair Styling",
    cat_Hair_Care: "Hair Care",
    cat_Skincare: "Skincare",
    cat_Beard_Care: "Beard Care",
    cat_Body_Care: "Body Care",
    // Products
    prod_clay_wax: "Clay Wax",
    prod_iron_gel: "Iron Gel",
    prod_gold_gum: "Gold Gum",
    prod_tayger_gum: "Tayger Gum",
    prod_hair_oil: "Hair Oil",
    prod_shampoo: "Shampoo",
    prod_face_mask: "Face Mask",
    prod_face_cream: "Face Cream",
    prod_beard_wash: "Beard Wash",
    prod_body_wash: "Body Wash",
    // Product page
    add_to_cart: "Add to Cart",
    added: "Added",
    back: "Back",
    category: "Category",
    size: "Size",
    availability: "In Stock",
    complete_routine: "Complete Your Routine",
    you_may_like: "You May Also Like",
    view_product: "View Product",
  },
  he: {
    nav_home: "בית",
    nav_products: "מוצרים",
    nav_cart: "עגלה",
    hero_tag: "מוצרי טיפוח פרימיום",
    hero_heading: "מה הסגנון שלך",
    hero_cta: "קנה עכשיו",
    collection_label: "הקולקציה",
    collection_title: "מוצרי טיפוח פרימיום",
    footer_copy: "כל הזכויות שמורות.",
    // Categories
    cat_Hair_Styling: "עיצוב שיער",
    cat_Hair_Care: "טיפוח שיער",
    cat_Skincare: "טיפוח עור",
    cat_Beard_Care: "טיפוח זקן",
    cat_Body_Care: "טיפוח גוף",
    // Products
    prod_clay_wax: "שעוות חימר",
    prod_iron_gel: "ג'ל ברזל",
    prod_gold_gum: "גום זהב",
    prod_tayger_gum: "גום טייגר",
    prod_hair_oil: "שמן שיער",
    prod_shampoo: "שמפו",
    prod_face_mask: "מסכת פנים",
    prod_face_cream: "קרם פנים",
    prod_beard_wash: "שטיפת זקן",
    prod_body_wash: "ג'ל רחצה",
    // Product page
    add_to_cart: "הוסף לעגלה",
    added: "נוסף",
    back: "חזרה",
    category: "קטגוריה",
    size: "נפח",
    availability: "במלאי",
    complete_routine: "השלם את השגרה שלך",
    you_may_like: "אולי גם תאהב",
    view_product: "צפה במוצר",
  },
} as const;

type TranslationKey = keyof typeof translations.en;

// Map product IDs to translation keys
export const productTranslationKey: Record<string, TranslationKey> = {
  "clay-wax": "prod_clay_wax",
  "iron-gel": "prod_iron_gel",
  "gold-gum": "prod_gold_gum",
  "tayger-gum": "prod_tayger_gum",
  "hair-oil": "prod_hair_oil",
  "shampoo": "prod_shampoo",
  "face-mask": "prod_face_mask",
  "face-cream": "prod_face_cream",
  "beard-wash": "prod_beard_wash",
  "body-wash": "prod_body_wash",
};

// Map category strings to translation keys
export const categoryTranslationKey: Record<string, TranslationKey> = {
  "Hair Styling": "cat_Hair_Styling",
  "Hair Care": "cat_Hair_Care",
  "Skincare": "cat_Skincare",
  "Beard Care": "cat_Beard_Care",
  "Body Care": "cat_Body_Care",
};

interface LanguageContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: TranslationKey) => string;
  dir: "ltr" | "rtl";
  isHe: boolean;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  const setLang = (l: Lang) => {
    setLangState(l);
    if (typeof window !== "undefined") {
      localStorage.setItem("eldon_lang", l);
    }
  };

  useEffect(() => {
    const saved = localStorage.getItem("eldon_lang") as Lang | null;
    if (saved === "he" || saved === "en") setLangState(saved);
  }, []);

  useEffect(() => {
    const dir = lang === "he" ? "rtl" : "ltr";
    document.documentElement.dir = dir;
    document.documentElement.lang = lang;
  }, [lang]);

  const t = (key: TranslationKey): string => translations[lang][key] as string;

  return (
    <LanguageContext.Provider
      value={{ lang, setLang, t, dir: lang === "he" ? "rtl" : "ltr", isHe: lang === "he" }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside LanguageProvider");
  return ctx;
}
