/** החליפו כאן פרטים לפי העסק האמיתי */
export const BAR_NAME = "המעברה";

export const SITE = {
  tagline: "נווה מדבר של אלכוהול ואוכל טוב בלב המכתש",
  instagramUrl: "https://www.instagram.com/mahabara_yeruham?igsh=M3ZxbjdtNTFjc3J6",
  /** קואורדינטות לדוגמה בירוחם — עדכנו לכתובת המדויקת */
  wazeUrl:
    "https://www.waze.com/live-map/directions?to=ll.30.988548%2C34.925387",
  /** עדכנו למספר וואטסאפ או דף הזמנות */
  reservationUrl: "https://wa.me/972509652030",
} as const;

export type OpeningHoursRow = {
  label: string;
  line: string;
};

export const OPENING_HOURS: readonly OpeningHoursRow[] = [
  { label: "א׳–ה׳", line: "17:30–אחרון הלקוחות" },
  { label: "ו׳", line: "12:30–30 דק׳ לפני שבת" },
  { label: "מוצ״ש", line: "30 דק׳ אחרי שבת–אחרון הלקוחות" },
] as const;

/** לוגו PNG שקוף — `public/brand/logo.png` */
export const BRAND_LOGO_PATH = "/brand/logo.png" as const;

/** תמונה רחבה מעל התפריטים — `public/brand/swiper/` */
export const SWIPER_HERO_IMAGE = {
  src: `/brand/swiper/${encodeURIComponent("WhatsApp Image 2026-05-12 at 18.09.43 (1).jpeg")}`,
  alt: "המעברה",
} as const;

/** סרטון מסך מלא אחרי מסע הלוגו — `public/brand/vid/` */
export const HERO_VIDEO = {
  src: `/brand/vid/${encodeURIComponent("WhatsApp Video 2026-05-13 at 14.27.27.mp4")}`,
  label: "סרטון המעברה",
  /** תצוגה מיידית בזמן טעינת הסרטון */
  poster: `/brand/swiper/${encodeURIComponent("WhatsApp Image 2026-05-12 at 18.09.43 (1).jpeg")}`,
} as const;

export type DrinkMenuItem = { name: string; price: string };

export type DrinkMenuSection = {
  category: string;
  items: readonly DrinkMenuItem[];
};

/** תפריט שתייה — המעברה (כולו בעברית) */
export const DRINK_MENU_SECTIONS: readonly DrinkMenuSection[] = [
  {
    category: "בירות",
    items: [
      {
        name: "בירות המעברה — בירה בוטיק מקומית (בלונד / איי־פי־איי / אדומה)",
        price: "25",
      },
      { name: "קארלסברג", price: "20" },
      { name: "הייניקן", price: "20" },
      { name: "גינס", price: "25" },
      { name: "גולדסטאר", price: "20" },
      { name: "ויינשטפאן / ויטרוס", price: "30" },
      { name: "קסטל", price: "30" },
      { name: "בירה שחורה (ללא אלכוהול)", price: "15" },
      { name: "בריזר", price: "25" },
      { name: "קורונה", price: "20" },
    ],
  },
  {
    category: "חבית (שליש ליטר | חצי ליטר)",
    items: [
      { name: "המעברה (בלונד)", price: "25 / 35" },
      { name: "קארלסברג", price: "20 / 28" },
      { name: "ויינשטפאן", price: "24 / 32" },
    ],
  },
  {
    category: "יינות — יקב פינטו (ייצור מקומי)",
    items: [
      { name: "אדום יבש / חצי יבש", price: "28" },
      { name: "לבן יבש / חצי יבש", price: "28" },
      { name: "מבעבע לבן", price: "32" },
      { name: "רוזה", price: "32" },
      { name: "מרטיני ביאנקו", price: "28" },
    ],
  },
  {
    category: "קוקטיילים",
    items: [
      { name: "מוחיטו", price: "42" },
      { name: "אפרול שפריץ", price: "41" },
      { name: "טריגר", price: "55" },
      { name: "מרגריטה", price: "45" },
      { name: "קוסמו ליצ'י", price: "45" },
      { name: "טקילה סאנרייז", price: "43" },
    ],
  },
  {
    category: "וודקה (צ'ייסר | כוס)",
    items: [
      { name: "רוסקי / פינלנדיה / פיגה / אבסולוט", price: "15 / 35" },
      { name: "בלוגה / גריי גוס", price: "20 / 40" },
      {
        name: "ואן גוך — טעמים: אסאי, מלון, אננס, אספרסו כפול",
        price: "18 / 40",
      },
    ],
  },
  {
    category: "ערק / אפריטיף (צ'ייסר | כוס)",
    items: [
      { name: "ערק", price: "15 / 30" },
      { name: "קמפרי", price: "15 / 30" },
      { name: "טובי 60", price: "15 / 33" },
      { name: "אוזו", price: "15 / 30" },
      { name: "ייגרמייסטר", price: "15 / 30" },
    ],
  },
  {
    category: "וויסקי — בלנדים (צ'ייסר | כוס)",
    items: [
      {
        name: "מאנקי שולדר, צ'ייבס, בלאק לייבל, ג'ק דניאל'ס (קלאסיק / דבש), ג'יימסון, גלנליווט",
        price: "20 / 40",
      },
      { name: "ג'ק דניאל'ס ג'נטלמן", price: "22 / 45" },
    ],
  },
  {
    category: "וויסקי — סינגל מאלט (צ'ייסר | כוס)",
    items: [
      { name: "גלנפידיך 12", price: "23 / 47" },
      { name: "גלנפידיך 14", price: "27 / 55" },
      { name: "גלנפידיך 18", price: "30 / 63" },
      { name: "מקאלן", price: "32 / 65" },
      { name: "רויאל 21", price: "35 / 70" },
    ],
  },
  {
    category: "טקילה (צ'ייסר | כוס)",
    items: [
      { name: "פטרון", price: "20 / 42" },
      { name: "אל חימדור", price: "18 / 40" },
      { name: "דובל דיאמנטה", price: "17 / 35" },
    ],
  },
  {
    category: "קוניאק (צ'ייסר | כוס)",
    items: [
      { name: "רמי מרטן", price: "20 / 40" },
      { name: "קורבואזיה", price: "20 / 40" },
    ],
  },
] as const;

/** מחיר כטקסט — תומך בטווחים כמו 35 / 42 */
export type FoodMenuItem = { name: string; price: string };

export type FoodMenuSection = {
  category: string;
  items: readonly FoodMenuItem[];
};

/** תפריט אוכל — המעברה (לפי התפריט ששלחת) */
export const FOOD_MENU_SECTIONS: readonly FoodMenuSection[] = [
  {
    category: "ראשונות",
    items: [
      { name: "חמוצי הבית", price: "5" },
      { name: "קרפצ'יו", price: "49" },
      { name: "סיגר כבד (3 יח')", price: "47" },
      { name: "פלטת ירקות", price: "35" },
      { name: "אדממה", price: "30" },
      { name: "כנפיים קריספיות", price: "42" },
      { name: "כנפיים בצ'ילי", price: "38" },
      { name: "סלט חסות", price: "42" },
      { name: "נשנושי עוף (8 / 12 יח')", price: "35 / 42" },
      { name: "פלטת מטוגנים", price: "45" },
      { name: "צ'יפס גדול", price: "30" },
      { name: "לחם פרנה עם מטבלים", price: "32" },
    ],
  },
  {
    category: "אפריטיף",
    items: [
      { name: "כבד דג", price: "25" },
      { name: "טונה מעושנת", price: "30" },
      { name: "ביצי דגים", price: "25" },
      { name: "פלטת מעושנים", price: "99" },
    ],
  },
  {
    category: "תוספות",
    items: [
      { name: "צ'יפס קטן", price: "15" },
      { name: "כדורי פירה", price: "20" },
      { name: "טבעות בצל", price: "18" },
      { name: "צ'יפס בטטה", price: "23" },
      { name: "הום פרייז", price: "25" },
      { name: "כרובית מטוגנת", price: "29" },
    ],
  },
  {
    category: "עיקריות",
    items: [
      { name: "עראייס (5 יח')", price: "55" },
      { name: "פיש אנד צ'יפס", price: "60" },
      {
        name: "פרנה קבב (1 / 2 יח') — פרנה אוורירית עם קציצות הבית, חציל מטוגן, טחינה ופלפל חריף",
        price: "40 / 70",
      },
      {
        name: "קריספי צ'יקן — מוגש בלחמניית המבורגר",
        price: "55",
      },
      { name: "מנת ילדים — שניצלונים וצ'יפס", price: "48" },
      { name: "המבורגר בקר / טלה", price: "55 / 60" },
      { name: "המבורגר צמחוני", price: "60" },
    ],
  },
  {
    category: "הטופ שלנו",
    items: [
      { name: "שום קונפי / פטריות / ריבת בצל / פלפל חריף", price: "5" },
      { name: "ביצת עין", price: "7" },
      { name: "אסאדו מפורק", price: "20" },
      { name: "גבינה טבעונית", price: "9" },
      { name: "כבד אווז", price: "55" },
      { name: "איולי הבית", price: "3" },
    ],
  },
  {
    category: "עסקיות (צ'יפס ופחית)",
    items: [
      { name: "המבורגר בקר / טלה", price: "75 / 79" },
      { name: "קריספי צ'יקן", price: "75" },
    ],
  },
  {
    category: "נרגילה",
    items: [{ name: "נרגילה", price: "30" }],
  },
  {
    category: "קינוחים",
    items: [
      { name: "סושי שוקולד", price: "35" },
      { name: "וופל בלגי", price: "35" },
      { name: "שוקו פאי", price: "25" },
    ],
  },
] as const;

export const FOOD_MENU_FOOTNOTE =
  "ספיישלים — שאלו את המלצר. כשרות רגילה, בשרי | פרווה.";

export type GalleryImage = { src: string; alt: string };

function foodAsset(filename: string): string {
  return `/brand/food/${encodeURIComponent(filename)}`;
}

/** תמונות אוכל מקומיות — `public/brand/food/` */
export const FOOD_GALLERY_IMAGES: readonly GalleryImage[] = [
  {
    src: foodAsset("WhatsApp Image 2026-05-12 at 18.09.51.jpeg"),
    alt: "מטבח המעברה",
  },
  {
    src: foodAsset("WhatsApp Image 2026-05-12 at 18.09.43.jpeg"),
    alt: "מטבח המעברה",
  },
  {
    src: foodAsset("WhatsApp Image 2026-05-12 at 18.09.51 (1).jpeg"),
    alt: "מטבח המעברה",
  },
  {
    src: foodAsset("WhatsApp Image 2026-05-12 at 18.09.51 (2).jpeg"),
    alt: "מטבח המעברה",
  },
  {
    src: foodAsset("WhatsApp Image 2026-05-12 at 18.09.51 (3).jpeg"),
    alt: "מטבח המעברה",
  },
  {
    src: foodAsset("WhatsApp Image 2026-05-12 at 18.09.51 (4).jpeg"),
    alt: "מטבח המעברה",
  },
] as const;
