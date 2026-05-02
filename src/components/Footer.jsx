import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-gray-300">
      {/* Main Footer */}
      <div className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            {/* About Section */}
            <div>
              <h3 className="text-2xl font-bold text-white mb-4">Explore Shillong</h3>
              <p className="text-gray-400 mb-4">
                Your ultimate guide to discovering the beauty, culture, and adventure of Shillong, Meghalaya.
              </p>
              <div className="flex gap-3">
                {[Facebook, Instagram, Twitter, Linkedin].map((Icon, idx) => (
                  <a
                    key={idx}
                    href="#"
                    className="w-10 h-10 rounded-full bg-primary-green hover:bg-dark-green flex items-center justify-center transition-colors duration-300"
                  >
                    <Icon size={18} className="text-white" />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-bold text-white mb-6">Quick Links</h4>
              <ul className="space-y-2">
                {['Places', 'Routes', 'Stays', 'Trip Plans', 'Food'].map((link) => (
                  <li key={link}>
                    <a href="#" className="hover:text-primary-green transition-colors duration-300">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-bold text-white mb-6">Contact Us</h4>
              <div className="space-y-3">
                <a href="tel:+917411281592" className="flex items-center gap-2 hover:text-primary-green transition-colors">
                  <Phone size={18} className="flex-shrink-0" />
                  +91 74112 81592
                </a>
                <a href="mailto:arunjotichakma70@gmail.com" className="flex items-center gap-2 hover:text-primary-green transition-colors">
                  <Mail size={18} className="flex-shrink-0" />
                  arunjotichakma70@gmail.com
                </a>
                <div className="flex items-start gap-2">
                  <MapPin size={18} className="flex-shrink-0 mt-1" />
                  <p>Police Bazaar,<br />Shillong, Meghalaya 793001</p>
                </div>
              </div>
            </div>

            {/* Emergency */}
            <div>
              <h4 className="text-lg font-bold text-white mb-6">Emergency Numbers</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <span className="font-semibold">Police:</span> 100
                </li>
                <li>
                  <span className="font-semibold">Ambulance:</span> 102
                </li>
                <li>
                  <span className="font-semibold">Fire:</span> 101
                </li>
                <li>
                  <span className="font-semibold">Tourist Police:</span> +91-XXXXXXXXXX
                </li>
                <li>
                  <span className="font-semibold">24/7 Support:</span> +91-XXXXXXXXXX
                </li>
              </ul>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-700 my-8"></div>

          {/* Bottom Footer */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Links */}
            <div className="flex flex-wrap gap-6 text-sm">
              <a href="#" className="hover:text-primary-green transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-primary-green transition-colors">
                Terms & Conditions
              </a>
              <a href="#" className="hover:text-primary-green transition-colors">
                About Us
              </a>
              <a href="#" className="hover:text-primary-green transition-colors">
                Blog
              </a>
            </div>

            {/* Copyright */}
            <div className="text-sm text-gray-400 md:text-right">
              <p>
                © {currentYear} All rights reserved by Aron Joti Chakma
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/91-7411281592"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 transform hover:scale-110 z-40"
        title="Chat on WhatsApp"
      >
        <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.272-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-4.871 1.209l-.348.179-.36-.104c-1.537-.446-2.99-1.384-3.974-2.664-.41-.544-.761-1.129-1.038-1.743l-.167-.404c-.505-1.222-.74-2.548-.74-3.868 0-1.003.151-1.994.45-2.954.281-.898.698-1.753 1.239-2.531 1.076-1.497 2.624-2.659 4.386-3.292 1.688-.599 3.537-.662 5.273-.186 1.732.475 3.29 1.465 4.489 2.795 1.198 1.33 1.936 2.997 2.107 4.769.171 1.772-.04 3.578-.62 5.278-1.174 3.581-4.317 6.367-8.14 7.099-3.822.732-7.864-.288-10.382-2.715-1.187-1.172-2.022-2.61-2.469-4.177-.445-1.567-.483-3.25-.108-4.894.375-1.643 1.047-3.194 1.995-4.509.948-1.314 2.159-2.416 3.558-3.188 1.398-.772 2.951-1.213 4.541-1.307 1.59-.094 3.192.17 4.68.781.382.156.756.334 1.12.533.145.076.286.16.424.252l.11-.063a12.036 12.036 0 011.68-1.184c.234-.12.476-.225.72-.318l.071-.024c1.268-.421 2.592-.632 3.928-.632 2.105 0 4.149.61 5.93 1.75 1.78 1.14 3.177 2.708 4.075 4.543 1.175 2.448 1.368 5.255.54 7.87-.828 2.615-2.576 4.892-4.859 6.475-2.284 1.584-5.016 2.381-7.834 2.248z" />
        </svg>
      </a>
    </footer>
  );
};

export default Footer;
