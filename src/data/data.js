export const placesData = [
  {
    id: 1,
    name: 'Umiam Lake',
    image: 'https://images.unsplash.com/photo-1526778543911-34a9c0a3a2d5?w=800&h=500&fit=crop',
    description: 'Pristine lake surrounded by lush greenery, perfect for boating and picnicking with breathtaking views.',
    openTime: '6:00 AM',
    closeTime: '6:00 PM',
    entryFee: '₹50',
    bestTime: 'October to March',
    distance: '15 km from city center',
    coordinates: { lat: 25.5961, lng: 91.8833 },
    activities: ['Boating', 'Fishing', 'Picnic', 'Photography'],
    rating: 4.7
  },
  {
    id: 2,
    name: 'Elephant Falls',
    image: 'https://images.unsplash.com/photo-1517649761258-fd23325ef2ac?w=800&h=500&fit=crop',
    description: 'Majestic three-tiered waterfall cascading through verdant valleys, a must-visit natural wonder.',
    openTime: '9:00 AM',
    closeTime: '5:00 PM',
    entryFee: 'Free',
    bestTime: 'June to September',
    distance: '12 km from city center',
    coordinates: { lat: 25.5556, lng: 91.8667 },
    activities: ['Trekking', 'Photography', 'Swimming', 'Picnic'],
    rating: 4.8
  },
  {
    id: 3,
    name: 'Shillong Peak',
    image: 'https://images.unsplash.com/photo-1540979388789-6cee28a1cdc9?w=800&h=500&fit=crop',
    description: 'Highest point in Shillong offering panoramic views of the city and surrounding mountains.',
    openTime: '6:00 AM',
    closeTime: '6:00 PM',
    entryFee: '₹20',
    bestTime: 'September to November',
    distance: '8 km from city center',
    coordinates: { lat: 25.5661, lng: 91.8865 },
    activities: ['Trekking', 'Photography', 'Sunset View', 'Bird Watching'],
    rating: 4.6
  },
  {
    id: 4,
    name: "Ward's Lake",
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800&h=500&fit=crop',
    description: 'Beautiful artificial lake in the heart of the city with walking trails and serene ambiance.',
    openTime: '6:00 AM',
    closeTime: '6:00 PM',
    entryFee: 'Free',
    bestTime: 'All year round',
    distance: '2 km from city center',
    coordinates: { lat: 25.5845, lng: 91.8866 },
    activities: ['Walking', 'Jogging', 'Cycling', 'Picnic'],
    rating: 4.5
  },
  {
    id: 5,
    name: 'Don Bosco Museum',
    image: 'https://images.unsplash.com/photo-1574169208507-84376144848b?w=800&h=500&fit=crop',
    description: 'Comprehensive museum showcasing the tribal culture, artifacts, and history of Northeast India.',
    openTime: '10:00 AM',
    closeTime: '5:00 PM',
    entryFee: '₹30',
    bestTime: 'October to March',
    distance: '3 km from city center',
    coordinates: { lat: 25.5896, lng: 91.8756 },
    activities: ['Cultural Learning', 'Photography', 'Museum Tour'],
    rating: 4.4
  },
  {
    id: 6,
    name: 'Laitlum Canyons',
    image: 'https://images.unsplash.com/photo-1518509562904-e7d35cd80a50?w=800&h=500&fit=crop',
    description: 'Hidden gem with stunning canyons, valleys, and breathtaking viewpoints for adventure seekers.',
    openTime: '7:00 AM',
    closeTime: '5:00 PM',
    entryFee: 'Free',
    bestTime: 'November to February',
    distance: '25 km from city center',
    coordinates: { lat: 25.4667, lng: 91.75 },
    activities: ['Trekking', 'Rock Climbing', 'Photography', 'Camping'],
    rating: 4.9
  },
  {
    id: 7,
    name: 'Police Bazaar',
    image: 'https://images.unsplash.com/photo-1515378791036-0648a57fb77b?w=800&h=500&fit=crop',
    description: 'Bustling commercial hub with shopping, dining, and local handicrafts. Heart of the city!',
    openTime: '10:00 AM',
    closeTime: '9:00 PM',
    entryFee: 'Free',
    bestTime: 'All year round',
    distance: 'City center',
    coordinates: { lat: 25.5885, lng: 91.8871 },
    activities: ['Shopping', 'Dining', 'Local Food', 'Street Market'],
    rating: 4.3
  },
  {
    id: 8,
    name: 'Cathedral Church',
    image: 'https://images.unsplash.com/photo-1558618047-3c8c76bb9a91?w=800&h=500&fit=crop',
    description: 'Stunning Gothic architecture dating back to 1887, a symbol of Shillong heritage.',
    openTime: '8:00 AM',
    closeTime: '5:00 PM',
    entryFee: 'Free',
    bestTime: 'All year round',
    distance: '2 km from city center',
    coordinates: { lat: 25.5892, lng: 91.8867 },
    activities: ['Religious Visit', 'Photography', 'Heritage Tour'],
    rating: 4.5
  }
];

export const routeData = [
  { from: 'Police Bazaar', to: 'Elephant Falls', distance: '12 km', time: '25 mins' },
  { from: 'Elephant Falls', to: 'Shillong Peak', distance: '5 km', time: '15 mins' },
  { from: "Ward's Lake", to: 'Don Bosco Museum', distance: '3 km', time: '10 mins' },
  { from: 'Shillong', to: 'Umiam Lake', distance: '15 km', time: '30 mins' },
  { from: 'Cathedral Church', to: 'Police Bazaar', distance: '2 km', time: '8 mins' },
  { from: 'Shillong Peak', to: 'Laitlum Canyons', distance: '20 km', time: '45 mins' },
  { from: 'Sweet Falls', to: 'Umiam Lake', distance: '10 km', time: '25 mins' },
  { from: 'Police Bazaar', to: "Ward's Lake", distance: '2 km', time: '8 mins' }
];

export const staysData = {
  'Umiam Lake': [
    {
      id: 1,
      name: 'Ri Kynjai Resort',
      type: 'Resort',
      image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&h=500&fit=crop',
      pricePerNight: '₹4,500 - ₹7,000',
      rating: 4.8,
      reviews: 245,
      amenities: ['WiFi', 'Parking', 'Restaurant', 'Lake View', 'Swimming Pool'],
      contact: '+91-XXXXXXXXXX'
    },
    {
      id: 2,
      name: 'Umiam Homestay',
      type: 'Homestay',
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=500&fit=crop',
      pricePerNight: '₹1,200 - ₹2,000',
      rating: 4.6,
      reviews: 89,
      amenities: ['WiFi', 'Kitchen', 'Garden', 'Home Cooked Food'],
      contact: '+91-XXXXXXXXXX'
    },
    {
      id: 3,
      name: 'Lake View Lodge',
      type: 'Lodge',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=500&fit=crop',
      pricePerNight: '₹2,000 - ₹3,500',
      rating: 4.5,
      reviews: 156,
      amenities: ['WiFi', 'Restaurant', 'Parking', 'Lake View'],
      contact: '+91-XXXXXXXXXX'
    }
  ],
  'Police Bazaar': [
    {
      id: 4,
      name: 'Hotel Centre Point',
      type: 'Hotel',
      image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&h=500&fit=crop',
      pricePerNight: '₹2,500 - ₹4,000',
      rating: 4.7,
      reviews: 312,
      amenities: ['WiFi', '24/7 Service', 'Restaurant', 'AC Rooms', 'Parking'],
      contact: '+91-XXXXXXXXXX'
    },
    {
      id: 5,
      name: 'Pinewood Hotel',
      type: 'Hotel',
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=500&fit=crop',
      pricePerNight: '₹1,500 - ₹2,800',
      rating: 4.4,
      reviews: 198,
      amenities: ['WiFi', 'Restaurant', 'Rooftop Cafe', 'Parking'],
      contact: '+91-XXXXXXXXXX'
    },
    {
      id: 6,
      name: 'Budget Guest House',
      type: 'Guest House',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=500&fit=crop',
      pricePerNight: '₹800 - ₹1,500',
      rating: 4.2,
      reviews: 87,
      amenities: ['WiFi', 'Common Kitchen', 'Shared Bathroom'],
      contact: '+91-XXXXXXXXXX'
    }
  ],
  'Elephant Falls': [
    {
      id: 7,
      name: 'Valley Resort Shillong',
      type: 'Resort',
      image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&h=500&fit=crop',
      pricePerNight: '₹3,500 - ₹5,500',
      rating: 4.6,
      reviews: 167,
      amenities: ['WiFi', 'Restaurant', 'Nature Trails', 'Garden'],
      contact: '+91-XXXXXXXXXX'
    },
    {
      id: 8,
      name: 'Forest Homestay',
      type: 'Homestay',
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=500&fit=crop',
      pricePerNight: '₹1,000 - ₹1,800',
      rating: 4.5,
      reviews: 72,
      amenities: ['WiFi', 'Kitchen', 'Bonfire', 'Nature View'],
      contact: '+91-XXXXXXXXXX'
    }
  ]
};

export const foodData = [
  {
    id: 1,
    name: 'Jadoh',
    image: 'https://images.unsplash.com/photo-1645068149198-78f90995622b?w=800&h=500&fit=crop',
    description: 'Traditional rice dish cooked with pork and served with local spices. A must-try Khasi delicacy.',
    restaurant: 'Local Food Courts & Restaurants',
    avgPrice: '₹150-250'
  },
  {
    id: 2,
    name: 'Dohneiiong',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=500&fit=crop',
    description: 'Spicy pork curry with local herbs, a signature Meghalayan dish with authentic flavors.',
    restaurant: 'Local Restaurants & Home-Based Eateries',
    avgPrice: '₹200-300'
  },
  {
    id: 3,
    name: 'Tungrymbai',
    image: 'https://images.unsplash.com/photo-1588137378633-dea1be7c9f31?w=800&h=500&fit=crop',
    description: 'Steamed and boiled soybean cooked with aromatic spices, a protein-rich vegetarian option.',
    restaurant: 'Traditional Khasi Restaurants',
    avgPrice: '₹100-180'
  },
  {
    id: 4,
    name: 'Momos',
    image: 'https://images.unsplash.com/photo-1609501676725-7186f017a4b8?w=800&h=500&fit=crop',
    description: 'Steamed dumplings filled with meat or vegetables, popular street food throughout Shillong.',
    restaurant: 'Street Food & Cafes',
    avgPrice: '₹50-100'
  },
  {
    id: 5,
    name: 'Local Tea & Snacks',
    image: 'https://images.unsplash.com/photo-1597318972793-e6e4c8a8dd0d?w=800&h=500&fit=crop',
    description: 'Aromatic local tea served with local snacks, experience the warmth of Shillong hospitality.',
    restaurant: 'Tea Cafes & Wayside Shops',
    avgPrice: '₹30-80'
  },
  {
    id: 6,
    name: 'Porkha (Pork Pie)',
    image: 'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=800&h=500&fit=crop',
    description: 'Savory pork-filled pastry, a delightful snack unique to Meghalaya.',
    restaurant: 'Local Bakeries & Restaurants',
    avgPrice: '₹80-150'
  }
];

export const tripPlans = [
  {
    id: 1,
    title: '1 Day Shillong Tour',
    duration: '1 Day',
    price: '₹1,500 - ₹2,500',
    itinerary: [
      { time: '9:00 AM', activity: 'Visit Cathedral Church' },
      { time: '10:30 AM', activity: 'Explore Police Bazaar & Shopping' },
      { time: '1:00 PM', activity: 'Lunch - Local Khasi Food' },
      { time: '2:30 PM', activity: 'Visit Ward\'s Lake' },
      { time: '4:00 PM', activity: 'Shillong Peak Sunset View' },
      { time: '6:00 PM', activity: 'Return to Hotel' }
    ]
  },
  {
    id: 2,
    title: '2 Day Shillong Tour',
    duration: '2 Days / 1 Night',
    price: '₹3,500 - ₹5,500',
    itinerary: [
      { time: 'Day 1: 9:00 AM', activity: 'Cathedral Church & Police Bazaar' },
      { time: '2:00 PM', activity: 'Lunch & Rest' },
      { time: '3:00 PM', activity: 'Ward\'s Lake & Don Bosco Museum' },
      { time: '6:00 PM', activity: 'Shillong Peak Sunset' },
      { time: 'Day 2: 7:00 AM', activity: 'Elephant Falls Trek' },
      { time: '11:00 AM', activity: 'Umiam Lake Boating' },
      { time: '2:00 PM', activity: 'Lunch' },
      { time: '3:00 PM', activity: 'Laitlum Canyons' },
      { time: '6:00 PM', activity: 'Return'  }
    ]
  },
  {
    id: 3,
    title: '3 Day Shillong + Cherrapunji Tour',
    duration: '3 Days / 2 Nights',
    price: '₹6,000 - ₹10,000',
    itinerary: [
      { time: 'Day 1', activity: 'Shillong City Tour (Cathedral, Police Bazaar, Ward\'s Lake)' },
      { time: 'Day 2', activity: 'Elephant Falls, Umiam Lake, Shillong Peak' },
      { time: 'Day 3', activity: 'Drive to Cherrapunji (50 km) - Nohkalikai Falls, Mawsmai Cave, Living Root Bridges' },
      { time: '', activity: 'Scenic photography & local tribal village visit' }
    ]
  }
];

export const reviews = [
  {
    id: 1,
    name: 'Priya Sharma',
    rating: 5,
    text: 'Amazing experience! Shillong is truly the Scotland of the East. The website helped me plan perfectly!',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Priya'
  },
  {
    id: 2,
    name: 'Rajesh Kumar',
    rating: 5,
    text: 'Best tourism guide for Shillong. Found great stays and places to visit. Highly recommended!',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rajesh'
  },
  {
    id: 3,
    name: 'Isha Patel',
    rating: 4,
    text: 'Very helpful website with detailed information about attractions and accommodations. Great job!',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Isha'
  }
];
