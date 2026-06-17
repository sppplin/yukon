import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, FlaskConical, Award } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0B3D62] text-white pt-12 pb-24 md:pb-12 border-t-2 border-[#E8590C]/30 select-none">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10 text-left">
          {/* Column 1: Company Blurb */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center">
              <img
                src="https://frosty-sun-568.linkyhost.com/?raw=true"
                alt="YUKON INDIA Logo"
                className="h-12 w-auto object-contain bg-white/95 rounded-lg p-1.5 shadow-sm"
                referrerPolicy="no-referrer"
              />
            </div>
            <p className="text-gray-300 text-xs md:text-sm leading-relaxed font-normal">
              Established in 1993, YUKON INDIA Corporation is a trusted manufacturer and supplier of lab wares, plasticware, glassware, instruments, and chemicals. With 30+ years of expertise, ISO-certified quality standards, and a customer-first approach, we deliver reliable solutions to leading research institutes, universities, and industries across India.
            </p>
            <div className="flex items-center gap-2 mt-1 text-[11px] text-[#F2A900] bg-[#0B3D62]/50 border border-[#F2A900]/25 rounded-full px-3 py-1 w-max">
              <Award size={13} className="shrink-0 text-[#F2A900]" />
              <span className="font-semibold tracking-wider">ISO 9001:2015 CERTIFIED</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-[#E8590C] text-[13px] font-bold uppercase tracking-wider mb-4 border-b border-white/10 pb-2">
              QUICK LINKS
            </h3>
            <ul className="flex flex-col gap-1">
              <li>
                <Link
                  to="/"
                  className="flex items-center text-gray-300 hover:text-white transition-colors duration-150 text-sm py-2 min-h-[44px] w-full"
                  id="footer-link-home"
                >
                  <span className="hover:translate-x-1 duration-150 transition-transform">Home</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  className="flex items-center text-gray-300 hover:text-white transition-colors duration-150 text-sm py-2 min-h-[44px] w-full"
                  id="footer-link-products"
                >
                  <span className="hover:translate-x-1 duration-150 transition-transform">Our Products</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="flex items-center text-gray-300 hover:text-white transition-colors duration-150 text-sm py-2 min-h-[44px] w-full"
                  id="footer-link-contact"
                >
                  <span className="hover:translate-x-1 duration-150 transition-transform">Contact Us</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Categories */}
          <div>
            <h3 className="text-[#E8590C] text-[13px] font-bold uppercase tracking-wider mb-4 border-b border-white/10 pb-2">
              CATEGORIES
            </h3>
            <ul className="flex flex-col gap-1">
              <li>
                <Link
                  to="/products"
                  className="flex items-center text-gray-300 hover:text-white transition-colors text-sm py-2 min-h-[44px]"
                  id="footer-cat-glassware"
                >
                  <span className="hover:translate-x-1 duration-150 transition-transform">Glassware</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  className="flex items-center text-gray-300 hover:text-white transition-colors text-sm py-2 min-h-[44px]"
                  id="footer-cat-plasticware"
                >
                  <span className="hover:translate-x-1 duration-150 transition-transform">Plasticware</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  className="flex items-center text-gray-300 hover:text-white transition-colors text-sm py-2 min-h-[44px]"
                  id="footer-cat-consumables"
                >
                  <span className="hover:translate-x-1 duration-150 transition-transform">Consumables</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  className="flex items-center text-gray-300 hover:text-white transition-colors text-sm py-2 min-h-[44px]"
                  id="footer-cat-educational"
                >
                  <span className="hover:translate-x-1 duration-150 transition-transform">Educational Supplies</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h3 className="text-[#E8590C] text-[13px] font-bold uppercase tracking-wider mb-4 border-b border-white/10 pb-2">
              GET IN TOUCH
            </h3>
            <ul className="flex flex-col gap-3 font-medium text-sm text-gray-300">
              <li className="flex items-start gap-2 py-1.5 min-h-[44px]">
                <Phone size={16} className="text-[#E8590C] shrink-0 mt-0.5" />
                <a
                  href="tel:+918447512326"
                  className="hover:text-white transition-colors"
                  id="footer-contact-phone"
                >
                  +91 8447512326
                </a>
              </li>
              <li className="flex items-start gap-2 py-1.5 min-h-[44px]">
                <Mail size={16} className="text-[#E8590C] shrink-0 mt-0.5" />
                <a
                  href="mailto:yukonindia45@gmail.com"
                  className="hover:text-white transition-colors break-all"
                  id="footer-contact-email"
                >
                  yukonindia45@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2 py-1.5 leading-relaxed min-h-[44px]">
                <MapPin size={18} className="text-[#E8590C] shrink-0 mt-0.5" />
                <span>
                  264, Gali No-5, Raghunathpuri, Baghu, Ghaziabad, Uttar Pradesh – 201001
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright bar */}
        <div className="border-t border-white/10 pt-6 text-center select-none">
          <p className="text-gray-400 text-xs tracking-wider">
            © 2026 Yukon India Corporation. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
