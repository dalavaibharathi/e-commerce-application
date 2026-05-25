const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Expanded Master Catalog featuring highly detailed, distinct product items
const masterCatalog = [
  // ==========================================
  // 👗 WOMEN'S TRADITIONAL & ETHNIC WEAR
  // ==========================================
  { 
    name: "Traditional White Kanjeevaram Silk Saree", 
    category: "Women Wear", 
    material: "Pure Silk", 
    colour: "White", 
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80" 
  },
  { 
    name: "Designer Georgette Black Partywear Saree", 
    category: "Women Wear", 
    material: "Georgette", 
    colour: "Black", 
    image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=600&q=80"
  },
  
  { 
    name: "Floral Premium Festive Summer Anarkali Kurti", 
    category: "Women Wear", 
    material: "Pure Cotton", 
    colour: "Pink", 
    image: "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=600&q=80" 
  },
  { 
    name: "Royal Velvet Heavy Embroidered Lehenga", 
    category: "Women Wear", 
    material: "Velvet", 
    colour: "Maroon", 
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=600&q=80" 
  },

  // ==========================================
  // 💍 JEWELRY & TRADITIONAL ORNAMENTS
  // ==========================================
  { 
    name: "Classic Silver Oxidised Meenakari Jhumkas", 
    category: "Jewellery", 
    material: "Silver Oxidised", 
    colour: "Silver", 
    image: "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=600&q=80"
  },
  { 
    name: "Royal Gold Plated Kundan Jhumka Set", 
    category: "Jewellery", 
    material: "Gold Plated", 
    colour: "Gold", 
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80" 
  },
  { 
    name: "Minimalist Diamond Cut Solitaire Pendant", 
    category: "Jewellery", 
    material: "Rose Gold", 
    colour: "Rose Gold", 
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80" 
  },
  { 
    name: "Bohemian Multi-Layered Beaded Necklace Set", 
    category: "Jewellery", 
    material: "Beads & Alloy", 
    colour: "Turquoise", 
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=600&q=80" 
  },

  // ==========================================
  // 👔 MEN'S FASHION Wear
  // ==========================================
  { 
    name: "Casual Slim Fit Indigo Denim Shirt", 
    category: "Men Wear", 
    material: "Denim Cotton", 
    colour: "Blue", 
    image: "https://images.unsplash.com/photo-1541101767792-f9b2b1c4f127?auto=format&fit=crop&w=600&q=80" 
  },
  { 
    name: "Formal Crisp Office Egyptian Cotton Shirt", 
    category: "Men Wear", 
    material: "Egyptian Cotton", 
    colour: "White", 
    image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=600&q=80" 
  },
  { 
    name: "Vintage Olive Green Windbreaker Bomber Jacket", 
    category: "Men Wear", 
    material: "Nylon Blend", 
    colour: "Olive", 
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80" 
  },
  { 
    name: "Smart Fit Charcoal Grey Polo T-Shirt", 
    category: "Men Wear", 
    material: "Matte Cotton", 
    colour: "Grey", 
    image: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&w=600&q=80" 
  },

  // ==========================================
  // 🧸 KIDS WEAR COLLECTIONS
  // ==========================================
  { 
    name: "Cute Cotton Pastel Yellow Summer Dress", 
    category: "Kids Wear", 
    material: "100% Cotton", 
    colour: "Yellow", 
    image: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=600&q=80" 
  },
  { 
    name: "Retro Polka Dot Party Mesh Frock", 
    category: "Kids Wear", 
    material: "Cotton Blend", 
    colour: "Red", 
    image: "https://images.unsplash.com/photo-1622290319146-7b63df48a635?auto=format&fit=crop&w=600&q=80" 
  },
  { 
    name: "Kids Playroom Soft Denim Overalls Crew Set", 
    category: "Kids Wear", 
    material: "Denim Soft", 
    colour: "Blue", 
    image: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=600&q=80" 
  },

  // ==========================================
  // 👟 FOOTWEAR LINEUP
  // ==========================================
  { 
    name: "Air-Cushioned Ultra Lightweight Sports Sneakers", 
    category: "Footwear", 
    material: "Mesh & Rubber", 
    colour: "White", 
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80" 
  },
  { 
    name: "Classic Handcrafted Tan Leather Slip-On Loafers", 
    category: "Footwear", 
    material: "Suede Leather", 
    colour: "Tan", 
    image: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=600&q=80" 
  },
  { 
    name: "Running Shoes Shock-Absorbing Trainers", 
    category: "Footwear", 
    material: "Synthetic Knit", 
    colour: "Neon Black", 
    image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=600&q=80" 
  },

  // ==========================================
  // ⌚ TECH ACCESSORIES & WATCHES
  // ==========================================
  { 
    name: "Midnight Black Minimalist Analog Leather Watch", 
    category: "Watches", 
    material: "Stainless Steel Band", 
    colour: "Black", 
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80" 
  },
  { 
    name: "Smart Fitness Active Track Band V2", 
    category: "Watches", 
    material: "Silicone Strap", 
    colour: "Black", 
    image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?auto=format&fit=crop&w=600&q=80" 
  },
  { 
    name: "Noise Cancelling Ergonomic Wireless Earbuds", 
    category: "Watches", 
    material: "Composite Hard Shell", 
    colour: "Matte White", 
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=600&q=80" 
  }
];

// Generates 120 dynamic, non-repetitive uniquely priced items inside store memory
const products = [];
for (let i = 1; i <= 120; i++) {
  const baseProduct = masterCatalog[i % masterCatalog.length];
  
  // Creates unique, distinct prices based on index shifts so no two items are exactly clones
  const uniquePriceShift = (i * 23) % 450;
  const price = 249 + uniquePriceShift; 

  products.push({
    id: i,
    name: `${baseProduct.name} (ID: #${1000 + i})`,
    image: baseProduct.image, 
    oldPrice: Math.floor(price * 2), // Clean 50% discount setup
    price: price,
    material: baseProduct.material,
    colour: baseProduct.colour,
    quantity: `${(i % 5) + 1} Pieces Left`,
    category: baseProduct.category
  });
}

let orders = [];

// API Configuration Routes
app.get("/api/products", (req, res) => {
  res.json(products);
});

app.get("/api/orders", (req, res) => {
  res.json(orders);
});

app.post("/api/orders", (req, res) => {
  const { user, email, items, totalAmount, paymentMethod } = req.body;
  
  if (!user || !items || !totalAmount) {
    return res.status(400).json({ success: false, message: "Required order properties missing" });
  }

  const newOrder = {
    orderId: "BHR-" + Math.floor(100000 + Math.random() * 900000),
    user,
    email,
    items,
    totalAmount,
    paymentMethod,
    timestamp: new Date().toLocaleString()
  };

  orders.push(newOrder);
  res.json({ success: true, order: newOrder });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`====================================================`);
  console.log(`  🚀 Bharathi Store Backend Online & Operational!`);
  console.log(`  🔗 Endpoint Available: http://localhost:${PORT}/api/products`);
  console.log(`====================================================`);
});