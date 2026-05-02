import { ChevronDown } from 'lucide-react';

const Hero = () => {
  const scrollToPlaces = () => {
    document.getElementById('places').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative h-screen overflow-hidden pt-16">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&h=900&fit=crop)',
          backgroundAttachment: 'fixed',
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center px-4">
        <div className="text-center space-y-6 animate-fadeInUp">
          {/* Main Title */}
          <h1 className="text-5xl md:text-7xl font-bold text-white drop-shadow-lg">
            Explore Shillong
          </h1>

          {/* Subtitle */}
          <p className="text-2xl md:text-3xl text-gray-200 font-light drop-shadow-md">
            Discover Scotland of the East
          </p>

          {/* Description */}
          <p className="text-lg md:text-xl text-gray-100 max-w-2xl drop-shadow-md">
            Immerse yourself in the misty hills, cascading waterfalls, and vibrant culture of Meghalaya's crown jewel
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
            <button
              onClick={scrollToPlaces}
              className="btn-primary group"
            >
              Plan Your Trip
              <ChevronDown className="inline ml-2 group-hover:translate-y-1 transition-transform" size={20} />
            </button>
            <button className="btn-secondary">
              Book Now
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown size={32} className="text-white" />
        </div>
      </div>

      {/* Wave Animation */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white dark:from-slate-900 to-transparent"></div>
    </div>
  );
};

export default Hero;
