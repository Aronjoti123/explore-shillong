import { useState } from 'react';
import { UtensilsCrossed, MapPin, DollarSign, Star, ArrowLeft, Coffee, Wine, Clock, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { foodData } from '../data/data';

const FoodPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [ratingFilter, setRatingFilter] = useState(0);

  const categories = [
    { id: 'all', label: 'All' },
    { id: 'traditional', label: 'Traditional' },
    { id: 'street', label: 'Street Food' },
    { id: 'cafes', label: 'Cafes' },
    { id: 'restaurants', label: 'Restaurants' }
  ];

  const ratings = [4.5, 4.0, 3.5, 3.0];

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 pt-20">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-pink-500 to-rose-500 text-white py-16">
        <div className="container-custom">
          <Link to="/" className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-4 transition-colors">
            <ArrowLeft size={20} />
            Back to Home
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Local Cuisine & Food
          </h1>
          <p className="text-xl text-white/90 max-w-2xl">
            Taste the authentic flavors of Meghalaya with our guide to local delicacies and popular eateries
          </p>
        </div>
      </div>

      {/* Food Content */}
      <div className="container-custom py-16">
        {/* Category Filter */}
        <div className="mb-12 flex flex-wrap gap-3 justify-center">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                selectedCategory === category.id
                  ? 'bg-primary-green text-white shadow-lg'
                  : 'bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Rating Filter */}
        <div className="mb-8 flex flex-wrap gap-3 justify-center">
          <span className="text-gray-600 dark:text-gray-400 py-2">Min Rating:</span>
          {ratings.map((rating) => (
            <button
              key={rating}
              className="px-3 py-1 rounded-full text-sm bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200"
            >
              {rating}+ ⭐
            </button>
          ))}
        </div>

        {/* Food Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {foodData.map((food, index) => (
            <div
              key={food.id}
              className="rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 card-hover group bg-white dark:bg-slate-800"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Food Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={food.image}
                  alt={food.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors duration-300"></div>

                {/* Food Icon Badge */}
                <div className="absolute top-4 right-4 w-12 h-12 bg-white/90 rounded-full flex items-center justify-center">
                  <UtensilsCrossed className="text-primary-green" size={24} />
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                  {food.name}
                </h3>

                <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
                  {food.description}
                </p>

                {/* Info */}
                <div className="space-y-2 mb-6 text-sm">
                  <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                    <MapPin size={16} className="text-primary-green flex-shrink-0" />
                    <span>{food.restaurant}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                    <DollarSign size={16} className="text-primary-green flex-shrink-0" />
                    <span className="font-semibold">{food.avgPrice}</span>
                  </div>
                </div>

                {/* Try Button */}
                <button className="w-full bg-primary-green/10 hover:bg-primary-green text-primary-green hover:text-white py-3 rounded-lg font-semibold transition-all duration-300">
                  Find Restaurant
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Popular Restaurants Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">
            🍽️ Popular Restaurants
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { name: 'Don Bosco Restaurant', type: 'Local Khasi', rating: 4.5, price: '₹300-500' },
              { name: 'City Hut Restaurant', type: 'Multi-cuisine', rating: 4.3, price: '₹250-400' },
              { name: 'Mango Tree Restaurant', type: 'Local & Chinese', rating: 4.4, price: '₹200-350' },
              { name: 'Sanjay Canteen', type: 'Street Food', rating: 4.2, price: '₹100-200' }
            ].map((restaurant, index) => (
              <div
                key={index}
                className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-between"
              >
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    {restaurant.name}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-2">{restaurant.type}</p>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={14}
                          className={i < Math.floor(restaurant.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-500">{restaurant.rating}</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-primary-green">{restaurant.price}</p>
                  <button className="mt-2 text-sm text-primary-green hover:text-dark-green">
                    View Menu →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Food Stats */}
        <div className="bg-gradient-to-r from-primary-green/10 to-pink-10 dark:from-primary-green/20 dark:to-pink-20/10 rounded-2xl p-8 md:p-12 border border-primary-green/20 mb-16">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <h3 className="text-4xl font-bold text-primary-green mb-2">15+</h3>
              <p className="text-gray-700 dark:text-gray-300">Traditional Local Dishes</p>
            </div>
            <div className="text-center">
              <h3 className="text-4xl font-bold text-primary-green mb-2">50+</h3>
              <p className="text-gray-700 dark:text-gray-300">Authentic Restaurants</p>
            </div>
            <div className="text-center">
              <h3 className="text-4xl font-bold text-primary-green mb-2">🏆</h3>
              <p className="text-gray-700 dark:text-gray-300">Award-Winning Cuisines</p>
            </div>
          </div>

          {/* Call to Action */}
          <div className="mt-8 pt-8 border-t border-primary-green/20">
            <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              📍 Popular Food Streets
            </h4>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              Visit Police Bazaar for street food, Laitumkhrah for local restaurants, and Khyndailad for authentic Khasi cuisine.
            </p>
            <button className="bg-primary-green hover:bg-dark-green text-white px-8 py-3 rounded-lg font-semibold transition-colors">
              Plan Culinary Tour
            </button>
          </div>
        </div>

        {/* Cafe & Coffee Section */}
        <div>
          <h2 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white flex items-center gap-3">
            <Coffee className="text-primary-green" />
            Cafes & Coffee Shops
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: 'Cafe Meghalaya', specialty: 'Local Coffee', rating: 4.6, timing: '8 AM - 9 PM' },
              { name: 'Glacier Cafe', specialty: 'Continental', rating: 4.4, timing: '9 AM - 8 PM' },
              { name: 'Hill Town Cafe', specialty: 'Bakery & Coffee', rating: 4.3, timing: '7 AM - 10 PM' }
            ].map((cafe, index) => (
              <div
                key={index}
                className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">{cafe.name}</h3>
                    <p className="text-gray-600 dark:text-gray-400">{cafe.specialty}</p>
                  </div>
                  <div className="flex items-center gap-1 bg-yellow-400 px-2 py-1 rounded-full">
                    <Star size={14} className="text-slate-900" />
                    <span className="text-sm font-bold text-slate-900">{cafe.rating}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                  <Clock size={16} />
                  <span>{cafe.timing}</span>
                </div>
                <button className="w-full border-2 border-primary-green text-primary-green hover:bg-primary-green hover:text-white py-2 rounded-lg font-semibold transition-all">
                  Visit Cafe
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodPage;
