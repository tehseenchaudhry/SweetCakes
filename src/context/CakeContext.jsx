import React, { createContext, useState } from 'react';


export const CakeContext = createContext();

const allCakes = [
  // WEDDING CAKES (5)
  {
    id: 1,
    name: "Royal White Wedding Cake",
    price: 2500,
    originalPrice: 3000,
    weight: "4.4 lbs",  
    rating: 4.9,
    reviews: 89,
    image: "https://liliyum.com/cdn/shop/products/whitefloralweddingcake_2400x.jpg?v=1666681719",
    occasion: "Wedding",
    flavor: "Vanilla",
    description: "A majestic white wedding cake decorated with elegant fondant flowers and pearl details. Perfect for your special day."
  },
  {
    id: 2,
    name: "Chocolate Wedding Cake",
    price: 2800,
    originalPrice: 3500,
    weight: "5.5 lbs",  
    rating: 4.8,
    reviews: 67,
    image: "https://images.squarespace-cdn.com/content/v1/51e555d2e4b0628c21722621/1581954872365-MAI0YUURNQ66QHP8CGXB/sugarbeesweets-signature-grooms-cake-unfinished-texture-ganache-pour-over-oreos.jpg",
    occasion: "Wedding",
    flavor: "Chocolate",
    description: "Rich chocolate cake with layers of chocolate ganache. A chocolate lover's dream wedding cake."
  },
  {
    id: 3,
    name: "Strawberry Wedding Cake",
    price: 2700,
    originalPrice: 3300,
    weight: "4.4 lbs",  
    rating: 4.7,
    reviews: 78,
    image: "https://i.pinimg.com/736x/63/75/48/6375480f08cbbfc3f78c84331679d8b3.jpg",
    occasion: "Wedding",
    flavor: "Strawberry",
    description: "Light and fluffy strawberry cake with fresh strawberry filling. Perfect for spring weddings."
  },
  {
    id: 4,
    name: "Red Velvet Wedding Cake",
    price: 3200,
    originalPrice: 4000,
    weight: "6.6 lbs",  
    rating: 5.0,
    reviews: 112,
    image: "https://www.gracebakery.in/images/red-rose-wedding-cake.webp",
    occasion: "Wedding",
    flavor: "Red Velvet",
    description: "Stunning red velvet cake with cream cheese frosting. A showstopper for any wedding."
  },
  {
    id: 5,
    name: "Pineapple Wedding Cake",
    price: 2400,
    originalPrice: 2900,
    weight: "4.4 lbs",  
    rating: 4.6,
    reviews: 56,
    image: "https://i0.wp.com/3.bp.blogspot.com/-UPFpiK3m7ZE/WtkuBH_iULI/AAAAAAAAYVQ/yi4b_JDg-IQDLRKjjdDqKvHS_KjAdOADwCLcBGAs/s2048/vegan_pineapple_upsidedown_cake.jpg?ssl=1",
    occasion: "Wedding",
    flavor: "Pineapple",
    description: "Tropical pineapple cake with creamy frosting. A unique choice for summer weddings."
  },

  // BIRTHDAY CAKES (5) 
  {
    id: 6,
    name: "Vanilla Birthday Cake",
    price: 1000,
    originalPrice: 1300,
    weight: "2.2 lbs",  
    rating: 4.4,
    reviews: 78,
    image: "https://www.onceuponachef.com/images/2012/11/Vanilla-Birthday-Cake-18-1200x1480.jpg",
    occasion: "Birthday",
    flavor: "Vanilla",
    description: "Classic vanilla cake with buttercream frosting. Perfect for any birthday celebration."
  },
  {
    id: 7,
    name: "Chocolate Birthday Cake",
    price: 1200,
    originalPrice: 1500,
    weight: "2.2 lbs",  
    rating: 4.7,
    reviews: 156,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400",
    occasion: "Birthday",
    flavor: "Chocolate",
    description: "Decadent chocolate cake with chocolate chips and fudge frosting."
  },
  {
    id: 8,
    name: "Strawberry Birthday Cake",
    price: 1100,
    originalPrice: 1400,
    weight: "2.2 lbs",  
    rating: 4.5,
    reviews: 98,
    image: "https://www.jocooks.com/wp-content/uploads/2024/06/strawberry-cake-1-30a.jpg",
    occasion: "Birthday",
    flavor: "Strawberry",
    description: "Fresh strawberry cake with real strawberry pieces in every bite."
  },
  {
    id: 9,
    name: "Red Velvet Birthday Cake",
    price: 1400,
    originalPrice: 1700,
    weight: "2.2 lbs",  
    rating: 4.8,
    reviews: 134,
    image: "https://cakemehometonight.com/wp-content/uploads/2023/02/24.jpg",
    occasion: "Birthday",
    flavor: "Red Velvet",
    description: "Rich red velvet cake with creamy cheese frosting. A birthday favorite."
  },
  {
    id: 10,
    name: "Pineapple Birthday Cake",
    price: 1150,
    originalPrice: 1450,
    weight: "2.2 lbs",  
    rating: 4.5,
    reviews: 67,
    image: "https://dreamydelightsbysidra.com/cdn/shop/files/pineapple-cake-dubai.jpg?v=1755880749&width=1946",
    occasion: "Birthday",
    flavor: "Pineapple",
    description: "Light and fruity pineapple cake with pineapple filling."
  },

  // ANNIVERSARY CAKES (5)
  {
    id: 11,
    name: "Vanilla Anniversary Cake",
    price: 1600,
    originalPrice: 2000,
    weight: "2.2 lbs",  
    rating: 4.6,
    reviews: 56,
    image: "https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=400",
    occasion: "Anniversary",
    flavor: "Vanilla",
    description: "Elegant vanilla cake with pearl decorations. Perfect for anniversaries."
  },
  {
    id: 12,
    name: "Chocolate Anniversary Cake",
    price: 1800,
    originalPrice: 2200,
    weight: "2.2 lbs",  
    rating: 4.7,
    reviews: 78,
    image: "https://i.pinimg.com/564x/05/0d/a9/050da980aa4c90e07577573a1386401f.jpg",
    occasion: "Anniversary",
    flavor: "Chocolate",
    description: "Rich chocolate cake with chocolate shavings. A romantic treat."
  },
  {
    id: 13,
    name: "Strawberry Anniversary Cake",
    price: 1700,
    originalPrice: 2100,
    weight: "2.2 lbs",  
    rating: 4.6,
    reviews: 67,
    image: "https://parisbaguette.com/wp-content/uploads/2026/03/b315abd4ef204f59a3a3c21b9870c67d-2.jpg",
    occasion: "Anniversary",
    flavor: "Strawberry",
    description: "Romantic strawberry cake with heart-shaped decorations."
  },
  {
    id: 14,
    name: "Red Velvet Anniversary Cake",
    price: 2000,
    originalPrice: 2500,
    weight: "3.3 lbs",  
    rating: 4.9,
    reviews: 112,
    image: "https://i.pinimg.com/736x/02/21/10/022110515e41e0406cfea393a85e58e7.jpg",
    occasion: "Anniversary",
    flavor: "Red Velvet",
    description: "Beautiful red velvet cake with cream cheese frosting and rose decorations."
  },
  {
    id: 15,
    name: "Pineapple Anniversary Cake",
    price: 1650,
    originalPrice: 2000,
    weight: "2.2 lbs",  
    rating: 4.5,
    reviews: 45,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcJdWm6Zgpl4KVOwm9LL4L4j5RqVJ3UQgk5A&s",
    occasion: "Anniversary",
    flavor: "Pineapple",
    description: "Tropical pineapple cake perfect for celebrating love."
  },

  // BABY SHOWER CAKES (5)
  {
    id: 16,
    name: "Vanilla Baby Shower Cake",
    price: 1500,
    originalPrice: 1800,
    weight: "2.2 lbs",  
    rating: 4.5,
    reviews: 34,
    image: "https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?w=400",
    occasion: "Baby Shower",
    flavor: "Vanilla",
    description: "Sweet vanilla cake with baby-themed decorations."
  },
  {
    id: 17,
    name: "Chocolate Baby Shower Cake",
    price: 1600,
    originalPrice: 2000,
    weight: "2.2 lbs",  
    rating: 4.6,
    reviews: 42,
    image: "https://cakestry15.com/cdn/shop/files/adventure-awaits-baby-shower-cake-3kg-chocolate-chip-noida.webp?v=1768654498&width=1946",
    occasion: "Baby Shower",
    flavor: "Chocolate",
    description: "Rich chocolate cake perfect for celebrating new arrival."
  },
  {
    id: 18,
    name: "Strawberry Baby Shower Cake",
    price: 1550,
    originalPrice: 1900,
    weight: "2.2 lbs",  
    rating: 4.5,
    reviews: 38,
    image: "https://candlescakes.com/cdn/shop/files/Untitleddesign_13_21b4fc4c-137c-4bec-a91b-3df778e478ed.png?v=1759603012",
    occasion: "Baby Shower",
    flavor: "Strawberry",
    description: "Pink strawberry cake with baby booties decoration."
  },
  {
    id: 19,
    name: "Blueberry Baby Shower Cake",
    price: 1700,
    originalPrice: 2100,
    weight: "2.2 lbs",  
    rating: 4.7,
    reviews: 45,
    image: "https://i.pinimg.com/736x/81/3a/22/813a22bb3266a26e8479206ea4c9f59a.jpg",
    occasion: "Baby Shower",
    flavor: "Blueberry",
    description: "Blueberry cake with blue decorations for baby boy."
  },
  {
    id: 20,
    name: "Pineapple Baby Shower Cake",
    price: 1500,
    originalPrice: 1800,
    weight: "2.2 lbs",  
    rating: 4.4,
    reviews: 29,
    image: "https://i.pinimg.com/736x/96/d3/81/96d3817b6dbe6fde6c73792d9db9ef48.jpg",
    occasion: "Baby Shower",
    flavor: "Pineapple",
    description: "Tropical pineapple cake with cute baby animals."
  },

  // PARTY CAKES (5)
  {
    id: 21,
    name: "Vanilla Party Cake",
    price: 1300,
    originalPrice: 1600,
    weight: "2.2 lbs",  
    rating: 4.5,
    reviews: 89,
    image: "https://gastronomia-foodtoorder.dapaolo.com.sg/cdn/shop/files/dapaolo_kid_vanillacake_01_grande.jpg?v=1752830381",
    occasion: "Party",
    flavor: "Vanilla",
    description: "Fun vanilla cake perfect for any party celebration."
  },
  {
    id: 22,
    name: "Chocolate Party Cake",
    price: 1400,
    originalPrice: 1700,
    weight: "2.2 lbs",  
    rating: 4.6,
    reviews: 98,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400",
    occasion: "Party",
    flavor: "Chocolate",
    description: "Rich chocolate cake that everyone will love."
  },
  {
    id: 23,
    name: "Strawberry Party Cake",
    price: 1350,
    originalPrice: 1650,
    weight: "2.2 lbs",  
    rating: 4.5,
    reviews: 76,
    image: "https://i.pinimg.com/736x/f4/b4/f1/f4b4f1c3b02cb806b7a792bdbe893089.jpg",
    occasion: "Party",
    flavor: "Strawberry",
    description: "Fresh strawberry cake with colorful sprinkles."
  },
  {
    id: 24,
    name: "Red Velvet Party Cake",
    price: 1600,
    originalPrice: 2000,
    weight: "2.2 lbs",  
    rating: 4.8,
    reviews: 112,
    image: "https://easyweeknightrecipes.com/wp-content/uploads/2022/02/red-velvet-cake-3.jpg",
    occasion: "Party",
    flavor: "Red Velvet",
    description: "Stunning red velvet cake that will be party highlight."
  },
  {
    id: 25,
    name: "Pineapple Party Cake",
    price: 1300,
    originalPrice: 1600,
    weight: "2.2 lbs",  
    rating: 4.4,
    reviews: 56,
    image: "https://www.edithpatisserie.com/image/cache/catalog/Custom%20Cake/Rustic%20Pineapple%20Topped%20Cake-550x550.jpg",
    occasion: "Party",
    flavor: "Pineapple",
    description: "Tropical pineapple cake for fun parties."
  },
  {
    id: 26,
    name: "Blueberry Party Cake",
    price: 1800,
    originalPrice: 2200,
    weight: "2.2 lbs",  
    rating: 4.7,
    reviews: 67,
    image: "https://susanbringsdessert.com/wp-content/uploads/2023/06/Lemon-Blueberry-Mascarpone-Cake-30-1.jpg",
    occasion: "Party",
    flavor: "Blueberry",
    description: "Delicious blueberry cake with cream cheese frosting."
  },
  {
    id: 27,
    name: "Double Chocolate Cake",
    price: 1900,
    originalPrice: 2300,
    weight: "3.3 lbs",  
    rating: 4.9,
    reviews: 134,
    image: "https://simply-delicious-food.com/wp-content/uploads/2015/04/IMG_1393-500x500.jpg",
    occasion: "Birthday",
    flavor: "Chocolate",
    description: "Double the chocolate, double the fun!"
  },
  {
    id: 28,
    name: "Strawberry Delight Cake",
    price: 1700,
    originalPrice: 2100,
    weight: "2.2 lbs",  
    rating: 4.6,
    reviews: 89,
    image: "https://orders.nuggetmarkets.net/media/24/04/0024508100000.jpg",
    occasion: "Anniversary",
    flavor: "Strawberry",
    description: "A delightful strawberry cake for special moments."
  },
  {
    id: 29,
    name: "Red Velvet Cupcakes Pack",
    price: 700,
    weight: "6 pcs",  
    rating: 4.7,
    reviews: 156,
    image: "https://www.allrecipes.com/thmb/W5Ou0-fSTAHi5vM9FdJkplRzgNQ=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/212429-red-velvet-cupcakes-ddmfs-0178-3x4-hero-e5cd9e2684dd4d90b40d9aa0d42e3ee2.jpg",
    occasion: "Party",
    flavor: "Red Velvet",
    description: "Pack of 6 delicious red velvet cupcakes."
  },
  {
    id: 30,
    name: "Pineapple Special Cake",
    price: 1600,
    originalPrice: 2000,
    weight: "4.4 lbs", 
    rating: 4.5,
    reviews: 45,
    image: "https://sentimentsexpress.com/cdn/shop/files/PineappleCake.png?v=1750942647",
    occasion: "Wedding",
    flavor: "Pineapple",
    description: "Special pineapple cake for your special day."
  }
];

// Provider Component
export const CakeProvider = ({ children }) => {
  // Filter States
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOccasion, setSelectedOccasion] = useState('All');
  const [selectedFlavor, setSelectedFlavor] = useState('All');
  const [sortBy, setSortBy] = useState('featured');
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  
  // 👇 PRODUCT DETAIL STATES 
  const [selectedWeight, setSelectedWeight] = useState('');
  const [quantity, setQuantity] = useState(1);
  
  // Cart States
  const [cartItems, setCartItems] = useState([]);
  const [cartTotal, setCartTotal] = useState(0);
  
  // Wishlist State
  const [wishlistItems, setWishlistItems] = useState([]);

  const occasions = ['All', 'Wedding', 'Birthday', 'Anniversary', 'Baby Shower', 'Party'];
  const flavors = ['All', 'Vanilla', 'Chocolate', 'Strawberry', 'Red Velvet', 'Pineapple', 'Blueberry'];

  // Filter Logic
  const filteredCakes = allCakes
    .filter(cake => {
      const matchesSearch = cake.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesOccasion = selectedOccasion === 'All' || cake.occasion === selectedOccasion;
      const matchesFlavor = selectedFlavor === 'All' || cake.flavor === selectedFlavor;
      return matchesSearch && matchesOccasion && matchesFlavor;
    })
    .sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      return 0;
    });

  // Cart Functions
  const addToCart = (cake, weight, qty) => {
    const existingItem = cartItems.find(item => item.id === cake.id && item.weight === weight);
    
    if (existingItem) {
      const updatedItems = cartItems.map(item =>
        item.id === cake.id && item.weight === weight
          ? { ...item, quantity: item.quantity + qty }
          : item
      );
      setCartItems(updatedItems);
    } else {
      const newItem = {
        id: cake.id,
        name: cake.name,
        price: cake.price,
        weight: weight,
        quantity: qty,
        image: cake.image
      };
      setCartItems([...cartItems, newItem]);
    }
    
    setCartTotal(prev => prev + (cake.price * qty));
  };

  const removeFromCart = (itemId) => {
    const item = cartItems.find(item => item.id === itemId);
    setCartTotal(prev => prev - (item.price * item.quantity));
    setCartItems(cartItems.filter(item => item.id !== itemId));
  };

  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity < 1) return;
    
    const item = cartItems.find(item => item.id === itemId);
    const priceDiff = item.price * (newQuantity - item.quantity);
    
    setCartTotal(prev => prev + priceDiff);
    setCartItems(cartItems.map(item =>
      item.id === itemId ? { ...item, quantity: newQuantity } : item
    ));
  };

  // Wishlist Functions
  const addToWishlist = (cake) => {
    const exists = wishlistItems.some(item => item.id === cake.id);
    
    if (!exists) {
      setWishlistItems([...wishlistItems, cake]);
    } else {
      removeFromWishlist(cake.id);
    }
  };

  const removeFromWishlist = (cakeId) => {
    setWishlistItems(wishlistItems.filter(item => item.id !== cakeId));
  };

  const isInWishlist = (cakeId) => {
    return wishlistItems.some(item => item.id === cakeId);
  };

  const value = {
    // Filter States
    searchTerm, setSearchTerm,
    selectedOccasion, setSelectedOccasion,
    selectedFlavor, setSelectedFlavor,
    sortBy, setSortBy,
    showMobileFilters, setShowMobileFilters,
    
    //  PRODUCT DETAIL STATES 
    selectedWeight, setSelectedWeight,
    quantity, setQuantity,
    
    // Cart States & Functions
    cartItems,
    cartTotal,
    addToCart,
    removeFromCart,
    updateQuantity,
    
    // Wishlist
    wishlistItems,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    
    // Data
    occasions, flavors,
    filteredCakes,
    allCakes,
  };

  return (
    <CakeContext.Provider value={value}>
      {children}
    </CakeContext.Provider>
  );
};
