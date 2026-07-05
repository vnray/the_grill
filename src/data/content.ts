export interface MenuItem {
  id: string
  name: string
  description: string
  priceRange: string
  image: string
  category: string
}

export interface BuffetOption {
  type: string
  price: string
  items: string[]
  bestFor: string
  image: string
}

export interface Testimonial {
  id: string
  name: string
  text: string
  rating: number
  photo: string
  tags: string[]
  priceRange: string
  likes: number
  timeAgo: string
  ownerReply?: string
  reviewPhotos: string[]
}

export interface GalleryImage {
  id: string
  src: string
  alt: string
}

export interface RestaurantInfo {
  name: string
  rating: number
  reviewCount: number
  cuisine: string[]
  priceRange: string
  address: string
  phone: string
  hours: string
  googleMapsEmbed: string
  googleMapsLink: string
  instagram: string
  facebook: string
  swiggyDineoutLink: string
  whatsappNumber: string
  whatsappPrefill: string
}

export const restaurantInfo: RestaurantInfo = {
  name: "The Grills, Food Junction",
  rating: 4.8,
  reviewCount: 2292,
  cuisine: ["Tandoori/Grill", "Chinese", "Thai", "North Indian"],
  priceRange: "₹200–600 per person",
  address: "Huda Complex, Sector 11, Gurugram, Haryana — Opposite Siddheshwar Chowk",
  phone: "+91-9876543210",
  hours: "Mon–Sun: 12:00 PM – 11:00 PM",
  googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3509.764!2d76.999!3d28.408!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d0a1e6b3c8b1d%3A0x1234567890abcdef!2sSector+11%2C+Gurugram%2C+Haryana!5e0!3m2!1sen!2sin!4v1",
  googleMapsLink: "https://maps.google.com/?q=Huda+Complex+Sector+11+Gurugram",
  instagram: "https://instagram.com/thegrillsfoodjunction",
  facebook: "https://facebook.com/thegrillsfoodjunction",
  swiggyDineoutLink: "https://www.swiggy.com/dineout",
  whatsappNumber: "+919876543210",
  whatsappPrefill: "Hi, I'd like to reserve a table for",
}

export const menuItems: MenuItem[] = [
  {
    id: "tandoori-starters",
    name: "Tandoori Starters",
    description: "Smoky, char-grilled perfection — marinated in house spices and cooked in a clay tandoor.",
    priceRange: "₹250–450",
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600&q=80",
    category: "Tandoori",
  },
  {
    id: "grills-kebabs",
    name: "Grills & Kebabs",
    description: "Juicy seekh kebabs, tangdi kebab, and sizzling grilled platters fresh off the fire.",
    priceRange: "₹300–550",
    image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=600&q=80",
    category: "Grill",
  },
  {
    id: "chinese",
    name: "Chinese",
    description: "Desi-Chinese fusion — sizzling hakka noodles, manchurian, and chili dishes packed with flavor.",
    priceRange: "₹200–400",
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600&q=80",
    category: "Chinese",
  },
  {
    id: "thai",
    name: "Thai",
    description: "Aromatic curries, tangy soups, and stir-fries with authentic Thai herbs and spices.",
    priceRange: "₹250–500",
    image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=600&q=80",
    category: "Thai",
  },
  {
    id: "curries-mains",
    name: "Curries & Mains",
    description: "Rich butter chicken, dal makhani, paneer specialties, and more North Indian classics.",
    priceRange: "₹250–600",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80",
    category: "North Indian",
  },
  {
    id: "breads",
    name: "Breads",
    description: "Soft butter naan, garlic naan, tandoori roti, and stuffed parathas — fresh from the tandoor.",
    priceRange: "₹40–120",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=80",
    category: "Breads",
  },
]

export const buffetOptions: BuffetOption[] = [
  {
    type: "Veg Buffet",
    price: "₹399 per person",
    items: [
      "4 varieties of starters",
      "2 main course options",
      "Dal makhani & paneer dish",
      "Rice, naan, salad",
      "Dessert included",
    ],
    bestFor: "Perfect for families, groups, and vegetarian food lovers",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80",
  },
  {
    type: "Non-Veg Buffet",
    price: "₹549 per person",
    items: [
      "Tandoori chicken & seekh kebab starters",
      "Butter chicken & mutton curry",
      "Chinese sizzler option",
      "Rice, naan, salad",
      "Dessert included",
    ],
    bestFor: "Great for meat-lovers, group dinners, and celebrations",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80",
  },
]

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "prashant agarwal",
    text: "This is a decent place in sec 14. Mostly suited for lunch and dinner. We went there with a bunch of friends for dinner and had manchow soup(it was okish), chowmin with chilly paneer. In the main course we had kadhai paneer and chaap. I won't say food was awesome though it was not bad as well.",
    rating: 4,
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&q=80",
    tags: ["Dine in", "Dinner"],
    priceRange: "",
    likes: 20,
    timeAgo: "4 years ago",
    ownerReply: "Thank you dear prashant for ur valuable feedback. Definitely we will work on this.",
    reviewPhotos: [
      "https://lh3.googleusercontent.com/grass-cs/ANxoTn0gmR8HgJhw_88XtFCv_ZyVjPi6F4faHxPvYzsqYvgt1_glcnlVZboa3F3m07NvKPMEJb1IQx7qcgs6KtiseYijXcZF_ey71llqR3Ho_NT9UzklRH-R23oV734DteH7FQsXu_lN=s400-w400-h400-rw",
      "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=400&q=80",
    ],
  },
  {
    id: "2",
    name: "Ankit Goyal",
    text: "We had Dinner there and selected Veg Buffet for 2 persons... it was variety of options and we enjoyed the evening. Taste is also delicious and lip smacking.",
    rating: 5,
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&q=80",
    tags: ["Dine in", "Dinner"],
    priceRange: "₹1,200–1,400",
    likes: 13,
    timeAgo: "4 years ago",
    reviewPhotos: [
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80",
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80",
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&q=80",
      "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=400&q=80",
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80",
      "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&q=80",
    ],
  },
  {
    id: "3",
    name: "Anindita Sharma",
    text: "The grills is a beautiful newly launched restaurant in Gurgaon. Buffet: Rs.299/- for veg and Rs.499/- for non-veg.",
    rating: 5,
    photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&q=80",
    tags: ["Buffet"],
    priceRange: "₹299–499",
    likes: 9,
    timeAgo: "7 years ago",
    reviewPhotos: [
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&q=80",
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&q=80",
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=400&q=80",
      "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=400&q=80",
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=80",
    ],
  },
  {
    id: "4",
    name: "Jatin Chawla",
    text: "The food here is amazing!! You will love the fine dine experience. The staff is really good and the food and buffet is served always on time. Do try it out for an amazing dining experience.",
    rating: 5,
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&q=80",
    tags: ["Dine in", "Buffet"],
    priceRange: "",
    likes: 12,
    timeAgo: "4 years ago",
    ownerReply: "Thank you jatin jee",
    reviewPhotos: [
      "https://images.unsplash.com/photo-1550966871-3ed3cdb51f3a?w=400&q=80",
      "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&q=80",
      "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&q=80",
      "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&q=80",
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80",
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&q=80",
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80",
      "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=400&q=80",
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80",
      "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=400&q=80",
    ],
  },
  {
    id: "5",
    name: "Dusmanta",
    text: "Hi, My daughter's birthday was on 17th November and we did our Birthday Party with 25 people in this restaurant 'The Grill Food Junction'. Before finalizing this restaurant we visited so many restaurants for food quality and the ambiance. We shortlisted 3 restaurants for the birthday party and 'The Grill Food Junction' was the best restaurant among them. First impression of this restaurant is its ambiance, interior design, lights.... this makes you happy on your face when you enter into the restaurant. Restaurant staff behaviour is very polite, soft-spoken and professionally skilled. I have no words to explain the food quality...!!! its really delicious...!!! You can't compare this restaurant food quality with others. All guests appreciated me for choosing this restaurant because of food quality and its taste. I am thankful to the restaurant owner and the complete management staff to make my daughter's birthday party happy and memorable.",
    rating: 5,
    photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&q=80",
    tags: ["Dine in", "Birthday Party"],
    priceRange: "",
    likes: 16,
    timeAgo: "4 years ago",
    ownerReply: "Thank you Dusmanta sir for ur wonderful & valuable feedback.",
    reviewPhotos: [
      "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=400&q=80",
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=400&q=80",
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=400&q=80",
      "https://images.unsplash.com/photo-1555244162-803834f70033?w=400&q=80",
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&q=80",
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=400&q=80",
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&q=80",
      "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=400&q=80",
    ],
  },
  {
    id: "6",
    name: "Mohit Anand",
    text: "Had a chance to visit this beauty. This is a casual dining place but the decor pretty impressive. The ambience was very appealing and the music was just a cherry to the cake. Coming to the food, the starters were a hit. My favorites were the tandoori chicken and seekh kebabs. Perfectly cooked and spiced.",
    rating: 5,
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&q=80",
    tags: ["Dine in", "Dinner"],
    priceRange: "",
    likes: 6,
    timeAgo: "7 years ago",
    reviewPhotos: [
      "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&q=80",
      "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=400&q=80",
      "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80",
    ],
  },
]

export const galleryImages: GalleryImage[] = [
  {
    id: "1",
    src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80",
    alt: "Restaurant interior ambiance",
  },
  {
    id: "2",
    src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80",
    alt: "Grilled chicken platter",
  },
  {
    id: "3",
    src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80",
    alt: "Vegetarian thali",
  },
  {
    id: "4",
    src: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=800&q=80",
    alt: "Tandoori starters",
  },
  {
    id: "5",
    src: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=800&q=80",
    alt: "Kebab platter",
  },
  {
    id: "6",
    src: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=800&q=80",
    alt: "Chinese sizzler",
  },
  {
    id: "7",
    src: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=800&q=80",
    alt: "Thai curry",
  },
  {
    id: "8",
    src: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&q=80",
    alt: "Butter chicken",
  },
]

export const heroImage = "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1400&q=85"
