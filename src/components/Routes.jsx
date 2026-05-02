import { Clock, MapPin } from 'lucide-react';
import { routeData } from '../data/data';

const Routes = () => {
  return (
    <section id="routes" className="section-padding bg-gradient-to-b from-white to-gray-50 dark:from-slate-900 dark:to-slate-800">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fadeInUp">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            Travel Routes & Distance
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-lg max-w-2xl mx-auto">
            Plan your journey with detailed route information between popular attractions
          </p>
        </div>

        {/* Routes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {routeData.map((route, index) => (
            <div
              key={index}
              className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 card-hover"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Route Header */}
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-primary-green/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-primary-green" size={24} />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-1">FROM</p>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                    {route.from}
                  </h3>
                </div>
              </div>

              {/* Arrow */}
              <div className="flex justify-center py-2">
                <div className="w-1 h-8 bg-gradient-to-b from-primary-green to-sky-blue rounded-full"></div>
              </div>

              {/* Destination */}
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-sky-blue/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-sky-blue" size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-1">TO</p>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                    {route.to}
                  </h3>
                </div>
              </div>

              {/* Route Info */}
              <div className="border-t border-gray-200 dark:border-slate-700 pt-4 mt-4 grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2">
                  <MapPin size={18} className="text-primary-green flex-shrink-0" />
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Distance</p>
                    <p className="font-bold text-gray-900 dark:text-white">{route.distance}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={18} className="text-primary-green flex-shrink-0" />
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Time (Car)</p>
                    <p className="font-bold text-gray-900 dark:text-white">{route.time}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tips Section */}
        <div className="bg-primary-green/10 dark:bg-primary-green/20 rounded-2xl p-8 border border-primary-green/20">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            💡 Travel Tips
          </h3>
          <ul className="space-y-3 text-gray-700 dark:text-gray-300">
            <li className="flex gap-3">
              <span className="text-primary-green font-bold">✓</span>
              <span>Best time to travel is between 9 AM to 5 PM to avoid traffic</span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary-green font-bold">✓</span>
              <span>Rent a car or hire a local taxi for comfortable travel between attractions</span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary-green font-bold">✓</span>
              <span>Weather in Shillong can be unpredictable, carry rain gear always</span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary-green font-bold">✓</span>
              <span>Local guides can enhance your experience with cultural insights</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Routes;
