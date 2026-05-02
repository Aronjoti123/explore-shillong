import { useState } from 'react';
import { Building2, Star, Phone, MapPin, ArrowLeft, Bed, Wifi, Car, UtensilsCrossed, Camera, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import { staysData } from '../data/data';

const StaysPage = () => {
  const [selectedArea, setSelectedArea] = useState('Umiam Lake');
  const areas = Object.keys(staysData);

  const amenityIcons = {
    'WiFi': Wifi,
    'Parking': Car,
    'Restaurant': UtensilsCrossed,
    'Lake View': MapPin,
    'Swimming Pool': Bed,
    'AC Rooms': Shield,
    '24/7 Service': Shield,
    'Rooftop Cafe': UtensilsCrossed,
    'Garden': MapPin,
    'Nature Trails': MapPin,
    'Nature View': MapPin,
    'Kitchen': UtensilsCrossed,
    'Bonfire': Shield
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 pt-20">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16">
        <div className="container-custom">
          <Link to="/" className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-4 transition-colors">
            <ArrowLeft size={20} />
            Back to Home
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Stays & Accommodations
          </h1>
          <p className="text-xl text-white/90 max-w-2xl">
            Choose from a variety of hotels, resorts, lodges, and homestays near tourist attractions
          </p>
        </div>
      </div>

      {/* Stays Content */}
      <div className="container-custom py-16">
        {/* Area Selection */}
        <div className="mb-12 flex flex-wrap gap-3 justify-center">
          {areas.map((area) => (
            <button
              key={area}
              onClick={() => setSelectedArea(area)}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                selectedArea === area
                  ? 'bg-primary-green text-white shadow-lg'
                  : 'bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200'
              }`}
            >
              {area}
            </button>
          ))}
        </div>

        {/* Stay Type Filter */}
        <div className="mb-8 flex flex-wrap gap-3 justify-center">
          {['All Types', 'Hotel', 'Resort', 'Lodge', 'Homestay', 'Guest House'].map((type, index) => (
            <button
              key={type}
              className={`px-4 py-1 rounded-full text-sm transition-colors ${
                index === 0
                  ? 'bg-slate-800 dark:bg-slate-700 text-white'
                  : 'bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-400'
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Stays Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {staysData[selectedArea].map((stay, index) => (
            <div
              key={stay.id}
              className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 card-hover"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden group">
                <img
                  src={stay.image}
                  alt={stay.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {/* Type Badge */}
                <div className="absolute top-4 right-4 bg-primary-green text-white px-4 py-2 rounded-full text-sm font-semibold">
                  {stay.type}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Name */}
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {stay.name}
                </h3>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className={i < Math.floor(stay.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                      />
                    ))}
                  </div>
                  <span className="font-semibold text-gray-900 dark:text-white">{stay.rating}</span>
                  <span className="text-sm text-gray-500 dark:text-gray-400">({stay.reviews} reviews)</span>
                </div>

                {/* Price */}
                <div className="mb-4 pb-4 border-b border-gray-200 dark:border-slate-700">
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Price per night</p>
                  <p className="text-2xl font-bold text-primary-green">
                    {stay.pricePerNight}
                  </p>
                </div>

{/* Amenities */}
                <div className="mb-6">
                  <p className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Amenities:</p>
                  <div className="flex flex-wrap gap-2">
                    {stay.amenities.map((amenity, idx) => {
                      const IconComponent = amenityIcons[amenity];
                      return (
                        <span
                          key={idx}
                          className="text-xs px-3 py-1 bg-primary-green/10 text-primary-green rounded-full flex items-center gap-1"
                        >
                          {IconComponent && <IconComponent size={12} />}
                          {amenity}
                        </span>
                      );
                    })}
                  </div>
                </div>

                {/* Contact & Book */}
                <div className="space-y-3">
                  <button className="w-full bg-primary-green hover:bg-dark-green text-white py-3 rounded-lg font-semibold transition-colors">
                    Book Now
                  </button>
                  <button className="w-full border-2 border-primary-green text-primary-green hover:bg-primary-green hover:text-white py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2">
                    <Phone size={18} />
                    Contact
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Info Box */}
        <div className="mt-16 bg-gradient-to-r from-primary-green/10 to-sky-blue/10 dark:from-primary-green/20 dark:to-sky-blue/20 rounded-2xl p-8 border border-primary-green/20">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            🏨 Accommodation Tips
          </h3>
          <div className="grid md:grid-cols-2 gap-4 text-gray-700 dark:text-gray-300">
            <ul className="space-y-3">
              <li className="flex gap-2">
                <span className="text-primary-green">→</span>
                Book in advance during peak season (Oct-Mar)
              </li>
              <li className="flex gap-2">
                <span className="text-primary-green">→</span>
                Homestays offer authentic local experience
              </li>
              <li className="flex gap-2">
                <span className="text-primary-green">→</span>
                Check cancellation policy before booking
              </li>
            </ul>
            <ul className="space-y-3">
              <li className="flex gap-2">
                <span className="text-primary-green">→</span>
                Budget stays near Police Bazaar for convenience
              </li>
              <li className="flex gap-2">
                <span className="text-primary-green">→</span>
                Resort stays offer better amenities
              </li>
              <li className="flex gap-2">
                <span className="text-primary-green">→</span>
                Compare prices across booking platforms
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StaysPage;
