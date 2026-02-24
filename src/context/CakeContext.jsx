import React, { createContext, useState } from 'react';

// Create Context - export for direct useContext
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
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhUE5hN1Oif70DSbeE3oxF6yLxypQNrabuDw&s",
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
    image: "https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=400",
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
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3E6CjHF7gDjAiuoZChttX2BCcynJyBMadhA&s",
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
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1k6TzPkF7sg2bV0pi6-yjiLwarc2UpXygjQ&s",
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
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVEbRyxWsdvNUWwF1eCQFrqs3cda7vUQiJiA&s",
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
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRErPtl7FQfOCIgnt3B2pC21QiUraOaxo3Ocw&s",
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
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvGfh2xO6iQg8sPVMA_fMRK6XbflXvEvToiA&s",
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
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLTHCS9Mc5addsMsI2YxR6XI2I_e_qdLOBwA&s",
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
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQU1j4q1vekv0SkdQqw0xud9TnxmV-ibdLQPw&s",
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
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOrcxuVvfJfwsN9VoP9hZAFIlFx1sdNeyXcA&s",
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
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuBvdsA-7JlgnaeqhjSIEbtJptOdfwUDYIwQ&s",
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
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdPEM7kof9MCi_AmG2WAHhWV4hAt2xg8NK7A&s",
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
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRT_2alqMNiGb2G9YJmh0RnDL2XUZUPkIjpxQ&s",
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
    image: "https://artpaperwonders.us/cdn/shop/products/strawberry-slipping-baby-shower-centerpieces-cutouts-party-decoration-506191.jpg?v=1678319912&width=1946",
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
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8BPyv-I9fmsfgItmMXtBMhgQodRYwdm4UbQ&s",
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
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBdfmvWlumN92EXR_hsiv1HLtPiyXvQ_O8Pw&s",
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
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShu49fU5qRWu8bpUUPpsAiSRLh4EOfiKGNLA&s",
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
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSreg15Wdos4-1c0UWTdfxhFLOB59XWhopL0A&s",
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
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-MrpbxbPVjFQEC59OwpCzWtOC4bZYvhCPVA&s",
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
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFejiZK2xhyfWnpgHh-m6SAUHlKdLUhQB8Gw&s",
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
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9X32SV4Y1kwnmU_oQKMJOc8othB5m2fsXEA&s",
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
    image: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=400",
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
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCzsLv564DP1eOtSKZFqs5Uc2-4ZoYW8ASgw&s",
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
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqtjdOG2nZvJ797UsIZPR52ZbQgX9wvcsmYg&s",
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
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1tZzm0wPneh-iHlB9jEcxUu_NDRm-SVNb8A&s",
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
