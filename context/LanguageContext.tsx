"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type Lang = "en" | "he" | "ar";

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
    added_to_cart: "Added to Cart",
    back: "Back",
    back_to_products: "Back to Products",
    category: "Category",
    size: "Size",
    availability: "In Stock",
    complete_routine: "Complete Your Routine",
    you_may_like: "You May Also Like",
    view_product: "View Product",
    quantity: "Quantity",
    // Product page section labels
    key_benefits: "Key Benefits",
    why_it_works: "Why It Works",
    how_to_use: "How To Use",
    how_to_use_sub: "Step-by-step guide for best results",
    product_details: "Product Details",
    the_specs: "The Specs",
    step: "Step",
    // Instagram section
    instagram_title: "Follow Our Journey",
    instagram_handle: "@eldon_barbershop",
    instagram_cta: "Follow on Instagram",
    instagram_sub: "Join our community of style-conscious men",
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
    added_to_cart: "נוסף לעגלה",
    back: "חזרה",
    back_to_products: "חזרה למוצרים",
    category: "קטגוריה",
    size: "נפח",
    availability: "במלאי",
    complete_routine: "השלם את השגרה שלך",
    you_may_like: "אולי גם תאהב",
    view_product: "צפה במוצר",
    quantity: "כמות",
    // Product page section labels
    key_benefits: "יתרונות עיקריים",
    why_it_works: "למה זה עובד",
    how_to_use: "כיצד להשתמש",
    how_to_use_sub: "מדריך שלב אחר שלב לתוצאות מיטביות",
    product_details: "פרטי המוצר",
    the_specs: "המפרט",
    step: "שלב",
    // Instagram section
    instagram_title: "עקבו אחרינו",
    instagram_handle: "@eldon_barbershop",
    instagram_cta: "עקבו באינסטגרם",
    instagram_sub: "הצטרפו לקהילה של גברים מודעים לסטייל",
  },
  ar: {
    nav_home: "الرئيسية",
    nav_products: "المنتجات",
    nav_cart: "السلة",
    hero_tag: "مستلزمات العناية الفاخرة",
    hero_heading: "ما هو أسلوبك",
    hero_cta: "تسوق الآن",
    collection_label: "المجموعة",
    collection_title: "مستلزمات العناية الفاخرة",
    footer_copy: "جميع الحقوق محفوظة.",
    // Categories
    cat_Hair_Styling: "تصفيف الشعر",
    cat_Hair_Care: "العناية بالشعر",
    cat_Skincare: "العناية بالبشرة",
    cat_Beard_Care: "العناية باللحية",
    cat_Body_Care: "العناية بالجسم",
    // Products
    prod_clay_wax: "شمع الطين",
    prod_iron_gel: "جل الحديد",
    prod_gold_gum: "صمغ الذهب",
    prod_tayger_gum: "صمغ تايغر",
    prod_hair_oil: "زيت الشعر",
    prod_shampoo: "شامبو",
    prod_face_mask: "قناع الوجه",
    prod_face_cream: "كريم الوجه",
    prod_beard_wash: "غسيل اللحية",
    prod_body_wash: "غسيل الجسم",
    // Product page
    add_to_cart: "أضف إلى السلة",
    added: "تمت الإضافة",
    added_to_cart: "تمت الإضافة للسلة",
    back: "رجوع",
    back_to_products: "العودة للمنتجات",
    category: "الفئة",
    size: "الحجم",
    availability: "متوفر",
    complete_routine: "أكمل روتينك",
    you_may_like: "قد يعجبك أيضاً",
    view_product: "عرض المنتج",
    quantity: "الكمية",
    // Product page section labels
    key_benefits: "الفوائد الرئيسية",
    why_it_works: "لماذا يعمل",
    how_to_use: "كيفية الاستخدام",
    how_to_use_sub: "دليل خطوة بخطوة لأفضل النتائج",
    product_details: "تفاصيل المنتج",
    the_specs: "المواصفات",
    step: "خطوة",
    // Instagram section
    instagram_title: "تابع رحلتنا",
    instagram_handle: "@eldon_barbershop",
    instagram_cta: "تابعنا على إنستغرام",
    instagram_sub: "انضم إلى مجتمعنا من الرجال الأنيقين",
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
  isRtl: boolean;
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
    if (saved === "he" || saved === "en" || saved === "ar") setLangState(saved);
  }, []);

  useEffect(() => {
    const dir = (lang === "he" || lang === "ar") ? "rtl" : "ltr";
    document.documentElement.dir = dir;
    document.documentElement.lang = lang;
  }, [lang]);

  const t = (key: TranslationKey): string => translations[lang][key] as string;
  const isRtl = lang === "he" || lang === "ar";

  return (
    <LanguageContext.Provider
      value={{ lang, setLang, t, dir: isRtl ? "rtl" : "ltr", isHe: lang === "he", isRtl }}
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
