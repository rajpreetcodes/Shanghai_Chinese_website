export type Diet = "veg" | "non-veg";

export type MenuItem = {
  name: string;
  description?: string;
  priceHalf?: number;
  priceFull: number;
  diet: Diet;
  signature?: boolean;
  spicy?: boolean;
};

export type MenuCategory = {
  id: string;
  title: string;
  titleChinese?: string;
  items: MenuItem[];
};

export const menu: MenuCategory[] = [
  {
    id: "soups",
    title: "Soups",
    titleChinese: "汤",
    items: [
      { name: "Sweet Corn Soup", description: "Veg / Chicken", priceFull: 180, diet: "veg" },
      { name: "Hot & Sour Soup", description: "Peppery, tangy, with tofu & bamboo shoots", priceFull: 200, diet: "veg", spicy: true },
      { name: "Manchow Soup", description: "Chef's signature, crispy noodle crown", priceFull: 210, diet: "veg", signature: true },
      { name: "Chicken Manchow Soup", description: "Spiced chicken broth, crispy noodles", priceFull: 240, diet: "non-veg", spicy: true },
      { name: "Prawn Lemon Coriander", description: "Thai-style, fragrant & light", priceFull: 280, diet: "non-veg" },
      { name: "Wonton Soup", description: "Steamed chicken dumplings in clear broth", priceFull: 260, diet: "non-veg" },
    ],
  },
  {
    id: "starters",
    title: "Starters",
    titleChinese: "开胃菜",
    items: [
      { name: "Veg Spring Rolls", description: "Hand-rolled, crisp rice paper", priceFull: 220, diet: "veg" },
      { name: "Veg Manchurian Dry", priceHalf: 200, priceFull: 320, diet: "veg" },
      { name: "Crispy Honey Chilli Potato", description: "Sticky-sweet, sesame topped", priceFull: 260, diet: "veg", signature: true },
      { name: "Paneer 65", description: "South-Chinese fusion, curry-leaf tempered", priceFull: 300, diet: "veg", spicy: true },
      { name: "Chicken Lollipop", description: "Drums of heaven, house marinade", priceFull: 340, diet: "non-veg", signature: true },
      { name: "Chilli Chicken Dry", priceHalf: 260, priceFull: 380, diet: "non-veg", spicy: true },
      { name: "Chicken Manchurian Dry", priceHalf: 260, priceFull: 380, diet: "non-veg" },
      { name: "Fresh Tender Prawn Mongolian", description: "Signature — tender prawns, Mongolian glaze", priceFull: 480, diet: "non-veg", signature: true },
      { name: "Crispy Fish Salt & Pepper", description: "Bekti, Sichuan peppercorn crust", priceFull: 440, diet: "non-veg", spicy: true },
    ],
  },
  {
    id: "noodles",
    title: "Noodles",
    titleChinese: "面条",
    items: [
      { name: "Veg Hakka Noodles", priceFull: 240, diet: "veg" },
      { name: "Veg Schezwan Noodles", priceFull: 260, diet: "veg", spicy: true },
      { name: "Veg Singaporean Noodles", description: "Turmeric-kissed, curry-leaf aroma", priceFull: 270, diet: "veg" },
      { name: "Chicken Hakka Noodles", priceFull: 290, diet: "non-veg", signature: true },
      { name: "Chicken Schezwan Noodles", priceFull: 310, diet: "non-veg", spicy: true },
      { name: "Mixed Non-Veg Noodles", description: "Chicken, prawn & egg", priceFull: 360, diet: "non-veg" },
      { name: "Triple Schezwan Chow", description: "Fried rice + noodles + gravy layered", priceFull: 420, diet: "non-veg", signature: true, spicy: true },
    ],
  },
  {
    id: "rice",
    title: "Fried Rice & Pot Rice",
    titleChinese: "炒饭",
    items: [
      { name: "Veg Fried Rice", priceFull: 240, diet: "veg" },
      { name: "Veg Schezwan Fried Rice", priceFull: 260, diet: "veg", spicy: true },
      { name: "Veg Burnt Garlic Fried Rice", priceFull: 270, diet: "veg" },
      { name: "Chicken Fried Rice", priceFull: 290, diet: "non-veg" },
      { name: "Triple Schezwan Fried Rice", description: "House signature — egg, chicken, prawn", priceFull: 380, diet: "non-veg", signature: true, spicy: true },
      { name: "Shanghai Pot Rice", description: "Signature — sizzling clay pot, house sauce", priceFull: 420, diet: "non-veg", signature: true },
      { name: "Thai Curry Rice — Veg", priceFull: 320, diet: "veg" },
      { name: "Thai Curry Rice — Chicken", priceFull: 360, diet: "non-veg" },
    ],
  },
  {
    id: "main-veg",
    title: "Main Course — Vegetarian",
    titleChinese: "素食",
    items: [
      { name: "Veg Manchurian Gravy", priceFull: 300, diet: "veg" },
      { name: "Chilli Paneer Gravy", priceFull: 340, diet: "veg", spicy: true },
      { name: "Paneer Schezwan", description: "Wok-tossed in fiery Sichuan sauce", priceFull: 360, diet: "veg", spicy: true },
      { name: "Kung Pao Vegetables", description: "Roasted peanuts, dried red chilli", priceFull: 320, diet: "veg", spicy: true },
      { name: "Mushroom Hunan", priceFull: 340, diet: "veg" },
    ],
  },
  {
    id: "main-nonveg",
    title: "Main Course — Non-Vegetarian",
    titleChinese: "荤菜",
    items: [
      { name: "Shanghai Chicken", description: "Our namesake — slow-glazed in dark house sauce", priceFull: 420, diet: "non-veg", signature: true },
      { name: "Chilli Chicken Roast", description: "Caramelised, smoky, slightly sticky", priceFull: 400, diet: "non-veg", signature: true, spicy: true },
      { name: "Chicken Manchurian Gravy", priceFull: 380, diet: "non-veg" },
      { name: "Kung Pao Chicken", priceFull: 400, diet: "non-veg", spicy: true },
      { name: "Sichuan Chicken", description: "Dark soy, ginger-garlic, chilli oil", priceFull: 420, diet: "non-veg", spicy: true },
      { name: "Hunan Lamb", description: "Slow-braised, rich gravy", priceFull: 520, diet: "non-veg" },
    ],
  },
  {
    id: "seafood",
    title: "Seafood",
    titleChinese: "海鲜",
    items: [
      { name: "Prawn Hong Kong Style", description: "Light garlic sauce, stir-fried greens", priceFull: 540, diet: "non-veg", signature: true },
      { name: "Chilli Garlic Prawns", priceFull: 520, diet: "non-veg", spicy: true },
      { name: "Prawn Manchurian", priceFull: 500, diet: "non-veg" },
      { name: "Bekti Hunan", description: "Pan-seared fillet, Hunan reduction", priceFull: 520, diet: "non-veg" },
      { name: "Crab Schezwan", description: "Market price on whole crab", priceFull: 680, diet: "non-veg", signature: true, spicy: true },
    ],
  },
  {
    id: "desserts",
    title: "Desserts",
    titleChinese: "甜品",
    items: [
      { name: "Date Pancake with Ice Cream", priceFull: 220, diet: "veg", signature: true },
      { name: "Honey Noodles with Ice Cream", priceFull: 220, diet: "veg" },
      { name: "Fried Ice Cream", description: "Crisp shell, cold centre", priceFull: 200, diet: "veg" },
      { name: "Darsan with Ice Cream", priceFull: 220, diet: "veg" },
    ],
  },
];
