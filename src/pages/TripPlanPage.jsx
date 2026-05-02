import { useState } from 'react';
import { MapPin, Clock, DollarSign, Check, ArrowLeft, Calendar, Wallet, Coffee,Camera, Mountain, TreePine } from 'lucide-react';
import { Link } from 'react-router-dom';
import { tripPlans } from '../data/data';

const TripPlanPage = () => {
  const [expandedPlan, setExpandedPlan] = useState(null);
  const [budget, setBudget] = useState('medium');

  const budgetPlans = [
    { id: 'low', label: 'Budget', min: '₹1,500', max: '₹3,000', color: 'bg-green-500' },
    { id: 'medium', label: 'Medium', min: '₹3,000', max: '₹6,000', color: 'bg-blue-500' },
    { id: 'high', label: 'Luxury', min: '₹6,000', max: '₹15,000', color: 'bg-purple-500' }
  ];

  const timelineItems = [
    { icon: Coffee, time: 'Morning 8-10 AM', title: 'Breakfast at Local Cafe', desc: 'Start your day with traditional Khasi breakfast' },
    { icon: Mountain, time: 'Morning 10-12 PM', title: 'Morning Exploration', desc: 'Visit nearby attractions' },
    { icon: TreePine, time: 'Afternoon 12-2 PM', title: 'Lunch Break', desc: 'Local cuisine lunch' },
    { icon: Camera, time: 'Afternoon 2-5 PM', title: 'Afternoon Activities', desc: 'Popular spots visit' },
    { icon: MapPin, time: 'Evening 5-7 PM', title: 'Evening View', desc: 'Sunset at scenic location' }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 pt-20">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white py-16">
        <div className="container-custom">
          <Link to="/" className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-4 transition-colors">
            <ArrowLeft size={20} />
            Back to Home
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Trip Plan
          </h1>
          <p className="text-xl text-white/90 max-w-2xl">
            Choose the perfect itinerary for your Shillong adventure with suggested timelines
          </p>
        </div>
      </div>

      {/* Trip Plans Content */}
      <div className="container-custom py-16">
        {/* Trip Type Selection */}
        <div className="mb-12 flex flex-wrap gap-4 justify-center">
          {['1 Day', '2 Days', '3 Days', 'Weekend', 'Custom'].map((type, index) => (
            <button
              key={type}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                index === 0
                  ? 'bg-primary-green text-white shadow-lg'
                  : 'bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200'
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Trip Plans Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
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

        {/* Budget Planner */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white flex items-center gap-3">
            <Wallet className="text-primary-green" />
            Budget Planner
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {budgetPlans.map((plan) => (
              <button
                key={plan.id}
                onClick={() => setBudget(plan.id)}
                className={`p-6 rounded-xl text-left transition-all ${
                  budget === plan.id
                    ? `${plan.color} text-white shadow-lg`
                    : 'bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300'
                }`}
              >
                <h3 className="text-xl font-bold mb-2">{plan.label}</h3>
                <p className="text-sm opacity-80 mb-1">Price Range:</p>
                <p className="text-lg font-semibold">{plan.min} - {plan.max}</p>
              </button>
            ))}
          </div>

          {/* Budget Breakdown */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg">
            <h3 className="text-xl font-bold mb-6 text-gray-900 dark:text-white">Suggested Breakdown</h3>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {['Accommodation', 'Food', 'Transport', 'Activities', 'Misc'].map((item) => (
                <div key={item} className="text-center p-4 bg-gray-50 dark:bg-slate-700 rounded-xl">
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">{item}</p>
                  <p className="text-xl font-bold text-primary-green">
                    {item === 'Accommodation' && '40%'}
                    {item === 'Food' && '25%'}
                    {item === 'Transport' && '20%'}
                    {item === 'Activities' && '10%'}
                    {item === 'Misc' && '5%'}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sample Timeline */}
        <div>
          <h2 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white flex items-center gap-3">
            <Calendar className="text-primary-green" />
            Suggested Daily Timeline
          </h2>

          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg">
            <div className="space-y-6">
              {timelineItems.map((item, index) => (
                <div key={index} className="flex gap-4">
                  <div className="w-12 h-12 bg-primary-green/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <item.icon size={24} className="text-primary-green" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-primary-green mb-1">{item.time}</p>
                    <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-1">{item.title}</h4>
                    <p className="text-gray-600 dark:text-gray-300">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Custom Package */}
        <div className="mt-12 bg-white dark:bg-slate-800 rounded-2xl p-8 md:p-12 shadow-lg">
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
              <button className="bg-primary-green hover:bg-dark-green text-white px-8 py-3 rounded-lg font-semibold transition-colors">
                Create Custom Package
              </button>
            </div>
            <div className="h-64 md:h-80 bg-gradient-to-br from-primary-green/20 to-sky-blue/20 rounded-xl flex items-center justify-center">
              <MapPin size={80} className="text-primary-green/30" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TripPlanPage;
