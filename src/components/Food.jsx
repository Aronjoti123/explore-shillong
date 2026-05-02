import { UtensilsCrossed, MapPin, DollarSign } from 'lucide-react';
import { foodData } from '../data/data';

const Food = () => {
  return (
    <section id="food" className="section-padding bg-white dark:bg-slate-900">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fadeInUp">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            Local Cuisine & Food
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-lg max-w-2xl mx-auto">
            Taste the authentic flavors of Meghalaya with our guide to local delicacies
          </p>
        </div>

        {/* Food Grid */}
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
                <button className="w-full bg-primary-green/10 hover:bg-primary-green text-primary-green hover:text-white py-2 rounded-lg font-semibold transition-all duration-300">
                  Find Restaurant
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Food Experience Section */}
        <div className="bg-gradient-to-r from-primary-green/10 to-sky-blue/10 dark:from-primary-green/20 dark:to-sky-blue/20 rounded-2xl p-8 md:p-12 border border-primary-green/20">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-4xl font-bold text-primary-green mb-2">15+</h3>
              <p className="text-gray-700 dark:text-gray-300">Traditional Local Dishes</p>
            </div>
            <div>
              <h3 className="text-4xl font-bold text-primary-green mb-2">50+</h3>
              <p className="text-gray-700 dark:text-gray-300">Authentic Restaurants</p>
            </div>
            <div>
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
            <button className="btn-primary">
              Plan Culinary Tour
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Food;
