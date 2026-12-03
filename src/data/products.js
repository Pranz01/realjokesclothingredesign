export const productCategories = ["All pieces", "T-shirts", "Hoodies", "Headwear", "Outerwear"];

export const products = [
  {
    id: "royal-symbols-hoodie-black",
    name: "Royal Symbols Hoodie",
    category: "Hoodies",
    color: "Black",
    price: 1750,
    originalPrice: 2200,
    badge: "Best seller",
    image: "https://realjokesclothing.com/cdn/shop/files/ROYALSYMBOLSHOODIE.png?v=1795707043",
    imageAlt: "Royal Symbols hoodie from Real Jokes Clothing",
  },
  {
    id: "rjc-core-snap-black",
    name: "RJC Core Snap",
    category: "Headwear",
    color: "Black",
    price: 1650,
    originalPrice: 2200,
    badge: "New arrival",
    image: "https://realjokesclothing.com/cdn/shop/files/CORESNAPBLACK.jpg?v=1791837421",
    imageAlt: "Black RJC Core Snap cap",
  },
  {
    id: "classic-script-black",
    name: "Classic Script",
    category: "T-shirts",
    color: "Black",
    price: 850,
    originalPrice: 1100,
    badge: "Fan favorite",
    image: "https://realjokesclothing.com/cdn/shop/files/ROYALSYMBOLS_B_1.png?v=1791843843",
    imageAlt: "Royal Symbols graphic T-shirt from Real Jokes Clothing",
  },
  {
    id: "wicked-jk-black",
    name: "Wicked JK",
    category: "Outerwear",
    color: "Black",
    price: 850,
    originalPrice: 1100,
    badge: "Limited style",
    image: "https://realjokesclothing.com/cdn/shop/files/WICKEDJKB.png?v=1784202739",
    imageAlt: "Wicked JK streetwear jacket from Real Jokes Clothing",
  },
];

export function formatPrice(amount) {
  return new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
    maximumFractionDigits: 0,
  }).format(amount);
}
