import { useState } from 'react';
import { MapPin, Clock, DollarSign, Check } from 'lucide-react';
import { tripPlans } from '../data/data';

const TripPlanner = () => {
  const [expandedPlan, setExpandedPlan] = useState(null);

  return (
    <section id="trip-plan" className="section-padding bg-gradient-to-b from-gray-50 to-white dark:from-slate-800 dark:to-slate-900">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fadeInUp">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            Trip Planner Packages
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-lg max-w-2xl mx-auto">
            Choose the perfect itinerary for your Shillong adventure
          </p>
        </div>

        {/* Trip Plans Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {tripPlans.map((plan, index) => (
            <div
              key={plan.id}
              className={`rounded-2xl overflow-hidden transition-all duration-300 card-hover ${
                index === 1
                  ? 'lg:scale-105 bg-gradient-to-br from-primary-green to-dark-green shadow-2xl'
                  : 'bg-white dark:bg-slate-800 shadow-lg'
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Featured Badge */}
              {index === 1 && (
                <div className="bg-yellow-400 text-slate-900 text-center py-2 font-bold">
                  ⭐ MOST POPULAR
                </div>
              )}

              {/* Header */}
              <div className={`p-8 ${index === 1 ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
                <h3 className="text-3xl font-bold mb-2">{plan.title}</h3>
                <p className={`mb-6 font-semibold flex items-center gap-2 ${index === 1 ? 'text-gray-100' : 'text-gray-600 dark:text-gray-300'}`}>
                  <Clock size={20} />
                  {plan.duration}
                </p>

                {/* Price */}
                <div className="mb-8">
                  <p className={`text-sm opacity-75 mb-2 ${index === 1 ? 'text-gray-100' : 'text-gray-500 dark:text-gray-400'}`}>
                    Starting From
                  </p>
                  <p className="text-4xl font-bold">{plan.price}</p>
                </div>

                {/* CTA Button */}
                <button
                  onClick={() => setExpandedPlan(expandedPlan === plan.id ? null : plan.id)}
                  className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 ${
                    index === 1
                      ? 'bg-white text-primary-green hover:bg-gray-100'
                      : 'bg-primary-green text-white hover:bg-dark-green'
                  }`}
                >
                  {expandedPlan === plan.id ? 'Hide Details' : 'View Itinerary'}
                </button>
              </div>

              {/* Itinerary Details */}
              {expandedPlan === plan.id && (
                <div className={`px-8 pb-8 border-t ${index === 1 ? 'border-white/20 text-white' : 'border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-300'}`}>
                  <div className="space-y-4 mt-6">
                    {plan.itinerary.map((item, idx) => (
                      <div key={idx} className="flex gap-4">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                          index === 1 ? 'bg-white/20 text-white' : 'bg-primary-green/10 text-primary-green'
                        }`}>
                          <Check size={16} />
                        </div>
                        <div className="flex-1">
                          {item.time && (
                            <p className={`text-sm font-semibold ${index === 1 ? 'text-gray-200' : 'text-gray-500 dark:text-gray-400'}`}>
                              {item.time}
                            </p>
                          )}
                          <p className="font-medium">{item.activity}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Booking Button */}
                  <button className={`w-full mt-6 py-3 rounded-lg font-semibold transition-all ${
                    index === 1
                      ? 'bg-white/20 hover:bg-white/30 text-white'
                      : 'bg-primary-green/10 hover:bg-primary-green/20 text-primary-green'
                  }`}>
                    Book This Package
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Custom Package Section */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 md:p-12 shadow-lg">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                🎯 Custom Package
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Can't find the perfect package? Create your own custom itinerary based on your preferences, budget, and interests.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex gap-3 items-start">
                  <Check className="text-primary-green flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-700 dark:text-gray-300">Personalized itinerary planning</span>
                </li>
                <li className="flex gap-3 items-start">
                  <Check className="text-primary-green flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-700 dark:text-gray-300">Flexible duration and activities</span>
                </li>
                <li className="flex gap-3 items-start">
                  <Check className="text-primary-green flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-700 dark:text-gray-300">Expert local guides included</span>
                </li>
                <li className="flex gap-3 items-start">
                  <Check className="text-primary-green flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-700 dark:text-gray-300">24/7 travel support</span>
                </li>
              </ul>
              <button className="btn-primary">Create Custom Package</button>
            </div>
            <div className="h-64 md:h-80 bg-gradient-to-br from-primary-green/20 to-sky-blue/20 rounded-xl flex items-center justify-center">
              <MapPin size={80} className="text-primary-green/30" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TripPlanner;
