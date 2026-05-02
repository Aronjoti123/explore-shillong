import { useState } from 'react';
import { Clock, DollarSign, Calendar, MapPin, Heart, ExternalLink, Star, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { placesData } from '../data/data';

const PlacesPage = () => {
  const [favorites, setFavorites] = useState([]);
  const [selectedPlace, setSelectedPlace] = useState(null);

  const toggleFavorite = (placeId) => {
    setFavorites(prev =>
      prev.includes(placeId)
        ? prev.filter(id => id !== placeId)
        : [...prev, placeId]
    );
  };

  const openMap = (place) => {
    const mapsUrl = `https://www.google.com/maps/search/${encodeURIComponent(place.name)}/@${place.coordinates.lat},${place.coordinates.lng},15z`;
    window.open(mapsUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 pt-20">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-primary-green to-dark-green text-white py-16">
        <div className="container-custom">
          <Link to="/" className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-4 transition-colors">
            <ArrowLeft size={20} />
            Back to Home
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Tourist Attractions
          </h1>
          <p className="text-xl text-white/90 max-w-2xl">
            Discover the most breathtaking destinations in Shillong with detailed information and travel guides
          </p>
        </div>
      </div>

      {/* Places Content */}
      <div className="container-custom py-16">
        {/* Filter */}
        <div className="mb-12 flex flex-wrap gap-4">
          <button className="px-6 py-2 rounded-full bg-primary-green text-white font-semibold">
            All Places
          </button>
          <button className="px-6 py-2 rounded-full bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 transition-colors">
            Lakes
          </button>
          <button className="px-6 py-2 rounded-full bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 transition-colors">
            Waterfalls
          </button>
          <button className="px-6 py-2 rounded-full bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 transition-colors">
            Mountains
          </button>
          <button className="px-6 py-2 rounded-full bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 transition-colors">
            Museums
          </button>
        </div>

        {/* Places Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {placesData.map((place, index) => (
            <div
              key={place.id}
              className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 card-hover"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden group">
                <img
                  src={place.image}
                  alt={place.name}
                  onError={(e) => e.target.src='https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=500&fit=crop'}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300"></div>

                {/* Favorite Button */}
                <button
                  onClick={() => toggleFavorite(place.id)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-white/90 hover:bg-white transition-all duration-200 z-10"
                >
                  <Heart
                    size={20}
                    className={favorites.includes(place.id) ? 'fill-red-500 text-red-500' : 'text-gray-400'}
                  />
                </button>

                {/* Rating Badge */}
                <div className="absolute bottom-4 left-4 flex items-center gap-1 bg-yellow-400 px-3 py-1 rounded-full text-sm font-semibold text-slate-900">
                  <Star size={16} />
                  {place.rating}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">
                  {place.name}
                </h3>

                <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
                  {place.description}
                </p>

                {/* Info Grid */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3 text-sm">
                    <Clock size={18} className="text-primary-green flex-shrink-0" />
                    <span className="text-gray-700 dark:text-gray-300">
                      <span className="font-semibold">{place.openTime}</span> - <span className="font-semibold">{place.closeTime}</span>
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-sm">
                    <DollarSign size={18} className="text-primary-green flex-shrink-0" />
                    <span className="text-gray-700 dark:text-gray-300 font-semibold">
                      Entry: {place.entryFee}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-sm">
                    <Calendar size={18} className="text-primary-green flex-shrink-0" />
                    <span className="text-gray-700 dark:text-gray-300">
                      <span className="font-semibold">Best Time:</span> {place.bestTime}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-sm">
                    <MapPin size={18} className="text-primary-green flex-shrink-0" />
                    <span className="text-gray-700 dark:text-gray-300">
                      {place.distance}
                    </span>
                  </div>
                </div>

                {/* Activities */}
                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {place.activities.map((activity, idx) => (
                      <span
                        key={idx}
                        className="text-xs px-3 py-1 bg-primary-green/10 text-primary-green rounded-full font-medium"
                      >
                        {activity}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Button */}
                <button
                  onClick={() => openMap(place)}
                  className="w-full bg-primary-green hover:bg-dark-green text-white py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2 group"
                >
                  View on Map
                  <ExternalLink size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PlacesPage;
