import { Mail, Send } from 'lucide-react';
import { useState } from 'react';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <section className="section-padding bg-gradient-to-r from-primary-green to-dark-green text-white">
      <div className="container-custom max-w-2xl">
        <div className="text-center space-y-6 animate-fadeInUp">
          {/* Icon */}
          <div className="inline-block p-4 bg-white/20 rounded-full">
            <Mail size={40} />
          </div>

          {/* Heading */}
          <h2 className="text-4xl md:text-5xl font-bold">
            Stay Updated
          </h2>

          <p className="text-lg text-gray-100">
            Subscribe to our newsletter to get exclusive travel tips, special offers, and updates about Shillong
          </p>

          {/* Subscribe Form */}
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 mt-8">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 px-6 py-3 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <button
              type="submit"
              className="px-8 py-3 bg-white text-primary-green font-bold rounded-lg hover:bg-gray-100 transition-colors duration-300 flex items-center justify-center gap-2"
            >
              {subscribed ? 'Subscribed!' : 'Subscribe'}
              <Send size={20} />
            </button>
          </form>

          {/* Success Message */}
          {subscribed && (
            <p className="text-green-200 font-semibold animate-fadeInUp">
              ✓ Thank you for subscribing! Check your email for exclusive offers.
            </p>
          )}

          {/* Social Links */}
          <div className="pt-8 border-t border-white/20">
            <p className="text-sm text-gray-200 mb-4">Follow us on social media</p>
            <div className="flex justify-center gap-4">
              {['facebook', 'instagram', 'twitter', 'youtube'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-12 h-12 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors duration-300 capitalize font-semibold"
                >
                  {social[0].toUpperCase()}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
