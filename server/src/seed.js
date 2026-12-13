import "dotenv/config";
import mongoose from "mongoose";
import Product from "./models/Product.js";

await mongoose.connect(process.env.MONGODB_URI);
if (await Product.countDocuments() === 0) {
  await Product.insertMany([
    { name: "The Wedding Edit", category: "Wedding Hampers", description: "A thoughtful celebration hamper with keepsakes, treats and personalised details.", priceFrom: 2499, featured: true, image: "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?auto=format&fit=crop&w=1000&q=85" },
    { name: "The Bridal Trousseau", category: "Trousseau", description: "Beautifully curated trousseau boxes and packing for the bride's special moments.", priceFrom: 3999, featured: true, image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=1000&q=85" },
    { name: "Little One Celebration", category: "Baby Shower", description: "Soft colours, sweet surprises and thoughtful gifts for a growing family.", priceFrom: 1799, featured: true, image: "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=1000&q=85" },
    { name: "First Birthday Magic", category: "Birthday", description: "Personalised birthday hampers and memorable return-gift ideas.", priceFrom: 1499, featured: true, image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1000&q=85" },
    { name: "Made Just for You", category: "Custom Gifts", description: "Tell us your occasion, colours and budget. We will create something personal.", priceFrom: null, featured: true, image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1000&q=85" }
  ]);
  console.log("Sample products added.");
} else console.log("Products already exist; seed skipped.");
await mongoose.disconnect();
