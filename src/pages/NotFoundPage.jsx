import { Link } from 'react-router-dom';
import { Home, ArrowLeft, Search } from 'lucide-react';

const NotFoundPage = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 pt-20">
      {/* Main Content */}
      <div className="container-custom py-16 flex flex-col items-center justify-center min-h-[80vh]">
        {/* Error Code */}
        <div className="text-center mb-8">
          <h1 className="text-[150px] md:text-[200px] font-bold text-primary-green/20 leading-none">
            404
          </h1>
        </div>

        {/* Message */}
        <div className="text-center -mt-16 mb-8">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Page Not Found
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-lg mx-auto">
            Oops! The page you're looking for doesn't exist. Let's get you back on track.
          </p>
        </div>

        {/* Search Suggestion */}
        <div className="bg-gray-50 dark:bg-slate-800 rounded-xl p-6 mb-8 max-w-md w-full">
          <div className="flex items-center gap-3 text-gray-500 dark:text-gray-400 mb-4">
            <Search size={20} />
            <span className="font-medium">Looking for something?</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Places', path: '/places' },
              { label: 'Routes', path: '/routes' },
              { label: 'Stays', path: '/stays' },
              { label: 'Trip Plan', path: '/trip-plan' },
              { label: 'Food', path: '/food' }
            ].map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="px-4 py-2 bg-white dark:bg-slate-700 rounded-lg text-center text-gray-700 dark:text-gray-200 hover:bg-primary-green hover:text-white transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            to="/"
            className="flex items-center gap-2 bg-primary-green hover:bg-dark-green text-white px-8 py-3 rounded-lg font-semibold transition-colors"
          >
            <Home size={20} />
            Go Home
          </Link>
          <button
            onClick={() => window.history.back()}
            className="flex items-center gap-2 border-2 border-primary-green text-primary-green hover:bg-primary-green hover:text-white px-8 py-3 rounded-lg font-semibold transition-all"
          >
            <ArrowLeft size={20} />
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
