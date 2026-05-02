import { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { reviews } from '../data/data';

const Reviews = () => {
  const [currentReview, setCurrentReview] = useState(0);

  const nextReview = () => {
    setCurrentReview((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setCurrentReview((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <section className="section-padding bg-gradient-to-b from-gray-50 to-white dark:from-slate-800 dark:to-slate-900">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fadeInUp">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            What Travelers Say
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-lg max-w-2xl mx-auto">
            Read testimonials from happy tourists who experienced the magic of Shillong
          </p>
        </div>

        {/* Reviews Slider */}
        <div className="relative max-w-4xl mx-auto">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8 md:p-12">
            {/* Review Card */}
            <div className="animate-fadeInUp">
              {/* Stars */}
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    className={i < reviews[currentReview].rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                  />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-xl text-gray-700 dark:text-gray-300 mb-8 italic">
                "{reviews[currentReview].text}"
              </p>

              {/* Reviewer Info */}
              <div className="flex items-center gap-4">
                <img
                  src={reviews[currentReview].image}
                  alt={reviews[currentReview].name}
                  className="w-16 h-16 rounded-full"
                />
                <div>
                  <h4 className="font-bold text-gray-900 dark:text-white text-lg">
                    {reviews[currentReview].name}
                  </h4>
                  <p className="text-gray-500 dark:text-gray-400">Verified Traveler</p>
                </div>
              </div>
            </div>

            {/* Navigation Arrows */}
            <div className="flex items-center justify-between mt-8 pt-8 border-t border-gray-200 dark:border-slate-700">
              <button
                onClick={prevReview}
                className="p-3 rounded-full bg-primary-green/10 hover:bg-primary-green text-primary-green hover:text-white transition-all duration-300"
              >
                <ChevronLeft size={24} />
              </button>

              {/* Indicators */}
              <div className="flex gap-2">
                {reviews.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentReview(idx)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      idx === currentReview
                        ? 'bg-primary-green w-8'
                        : 'bg-gray-300 dark:bg-gray-600'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={nextReview}
                className="p-3 rounded-full bg-primary-green/10 hover:bg-primary-green text-primary-green hover:text-white transition-all duration-300"
              >
                <ChevronRight size={24} />
              </button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          <div className="text-center">
            <h3 className="text-5xl font-bold text-primary-green mb-2">4.8/5</h3>
            <p className="text-gray-600 dark:text-gray-300">Average Rating</p>
          </div>
          <div className="text-center">
            <h3 className="text-5xl font-bold text-primary-green mb-2">2000+</h3>
            <p className="text-gray-600 dark:text-gray-300">Happy Travelers</p>
          </div>
          <div className="text-center">
            <h3 className="text-5xl font-bold text-primary-green mb-2">98%</h3>
            <p className="text-gray-600 dark:text-gray-300">Recommendation Rate</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
