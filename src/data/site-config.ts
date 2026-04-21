export const siteConfig = {
  name: "Shanghai Chinese Cuisine",
  nameHindi: "शांघाय",
  nameChinese: "上海",
  tagline: "Authentic Indo-Chinese since 2010",
  description:
    "Home-style Indo-Chinese, Seafood & Thai in Vile Parle East — crafted without MSG, with less oil, since 2010.",
  establishedYear: 2010,
  address: {
    line1: "Shop No. 6, Hari Leela Premises CHS",
    line2: "Ram Mandir Road, Vile Parle (East)",
    city: "Mumbai",
    pincode: "400057",
    landmark: "Near HDFC Bank",
  },
  phone: "+91 78610 04444",
  phoneE164: "917861004444",
  email: "hello@shanghaichinese.in",
  hours: [
    { label: "Lunch", value: "12:00 PM – 3:00 PM" },
    { label: "Dinner", value: "7:00 PM – 11:30 PM" },
  ],
  hoursNote: "Open all 7 days",
  social: {
    instagram: "https://www.instagram.com/",
    facebook: "https://www.facebook.com/",
  },
  ordering: {
    zomato:
      "https://www.zomato.com/mumbai/shanghai-chinese-food-vile-parle-east",
    swiggy:
      "https://www.swiggy.com/restaurants/shanghai-chinese-food-east-vile-parle-mumbai-37254",
    eazydiner:
      "https://www.eazydiner.com/mumbai/shanghai-chinese-food-vile-parle-east-229170",
  },
  googleMapsEmbed:
    "https://www.google.com/maps?q=Ram+Mandir+Road,Vile+Parle+East,Mumbai+400057&output=embed",
  googleMapsLink:
    "https://www.google.com/maps/search/?api=1&query=Shanghai+Chinese+Cuisine+Ram+Mandir+Road+Vile+Parle+East+Mumbai+400057",
};

export type SiteConfig = typeof siteConfig;
