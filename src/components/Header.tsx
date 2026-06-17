import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Mail, Menu, X, ShieldCheck, FileSpreadsheet, ArrowRight } from 'lucide-react';
import { WhatsAppIcon } from './Icons';
import { useApp } from '../context/AppContext';

export const Header: React.FC = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const location = useLocation();
  const { openEnquireModal } = useApp();

  // Close drawer on route change
  useEffect(() => {
    setIsDrawerOpen(false);
  }, [location]);

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (isDrawerOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isDrawerOpen]);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Products', path: '/products' },
    { label: 'Contact Us', path: '/contact' },
  ];

  return (
    <header className="w-full z-50">
      {/* Thin Top Utility Bar */}
      <div className="hidden md:block bg-[#0B3D62] text-white text-xs select-none border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 h-9 flex justify-between items-center">
          {/* Left Side: Dynamic Trust Badges */}
          <div className="flex items-center gap-4 text-white/90">
            <span className="flex items-center gap-1 font-semibold text-[11px]">
              <ShieldCheck size={14} className="text-[#F2A900]" />
              ISO 9001:2015 Certified Manufacturer & Supplier
            </span>
            <span className="hidden lg:inline text-white/50">|</span>
            <span className="hidden lg:flex items-center gap-1 font-semibold text-[11px] text-[#F3F4F6]">
              🔬 Govt. MSME Registered Industrial Contractor
            </span>
          </div>

          {/* Right Side: Quick Active Contacts */}
          <div className="flex items-center gap-4">
            <a
              href="mailto:yukonindia45@gmail.com"
              className="flex items-center gap-1.5 text-white/90 hover:text-[#F2A900] transition-colors focus:outline-none focus:ring-1 focus:ring-orange-500 rounded px-1.5 py-0.5"
              id="link-topbar-email"
            >
              <Mail size={12} className="text-[#F2A900]" />
              <span className="font-mono text-[11px] font-medium">yukonindia45@gmail.com</span>
            </a>
            <span className="text-white/30">|</span>
            <a
              href="https://wa.me/918447512326"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-[#25D366] hover:text-[#41f984] font-bold text-[11px] transition-colors"
            >
              <WhatsAppIcon size={12} className="fill-[#25D366] text-[#25D366]" />
              <span>WhatsApp Live Support</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="sticky top-0 bg-white/95 backdrop-blur-md border-b border-[#E2E6EA] z-40 select-none shadow-sm">
        <div className="max-w-7xl mx-auto px-4 h-16 md:h-20 flex justify-between items-center">
          {/* Logo Brand portion */}
          <Link
            to="/"
            className="flex items-center group focus:outline-none focus:ring-2 focus:ring-orange-600 rounded-lg p-1"
            id="brand-logo"
          >
            <img
              src="https://frosty-sun-568.linkyhost.com/?raw=true"
              alt="YUKON INDIA Logo"
              className="h-10 md:h-[50px] w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
              referrerPolicy="no-referrer"
            />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8 h-full">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative text-sm text-[#1A1F26] font-bold tracking-wide uppercase transition-colors duration-200 outline-none hover:text-[#11598C] focus:text-[#11598C] min-h-[44px] flex items-center`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-1 bg-[#E8590C] rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Dual Action Conversion Block (Desktop) */}
          <div className="hidden lg:flex items-center gap-2.5">
            <a
              href="tel:+918447512326"
              className="bg-[#0B3D62] hover:bg-[#11598C] active:scale-95 text-white font-extrabold text-xs h-9 px-4 rounded-lg flex items-center gap-1.5 shadow-sm transition-all duration-150 uppercase tracking-widest justify-center"
              id="cta-header-call-now"
            >
              <Phone size={13} className="animate-pulse" />
              <span>Call Helpline</span>
            </a>

            <a
              href="https://wa.me/918447512326"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] hover:bg-[#20ba5a] active:scale-95 text-white font-extrabold text-xs h-9 px-4 rounded-lg flex items-center gap-1.5 shadow-sm transition-all duration-150 uppercase tracking-widest justify-center"
              id="cta-header-whatsapp-now"
            >
              <WhatsAppIcon size={13} className="fill-white text-white" />
              <span>WhatsApp Now</span>
            </a>
          </div>

          {/* Mobile Conversation Controls */}
          <div className="flex lg:hidden items-center gap-1.5">
            {/* Slim Call Button */}
            <a
              href="tel:+918447512326"
              className="bg-[#0B3D62] active:scale-95 text-white font-extrabold text-[10px] h-8 px-2.5 rounded-lg flex items-center gap-1 shadow-sm transition-all uppercase tracking-wider cursor-pointer"
              aria-label="Call Now"
              id="cta-mobile-call"
            >
              <Phone size={11} />
              <span>Call</span>
            </a>

            {/* Slim WhatsApp Button */}
            <a
              href="https://wa.me/918447512326"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] active:scale-95 text-white font-extrabold text-[10px] h-8 px-2.5 rounded-lg flex items-center gap-1 shadow-sm transition-all uppercase tracking-wider cursor-pointer"
              aria-label="WhatsApp Now"
              id="cta-mobile-whatsapp"
            >
              <WhatsAppIcon size={11} className="fill-white text-white" />
              <span>WhatsApp</span>
            </a>

            {/* Mobile Hamburger Toggle Button */}
            <button
              onClick={() => setIsDrawerOpen(!isDrawerOpen)}
              className="flex items-center justify-center text-[#0B3D62] hover:bg-[#F5F7FA] active:bg-[#E2E6EA] p-1.5 rounded-lg transition-colors min-w-[34px] min-h-[34px]"
              aria-label="Toggle navigation drawer"
              id="btn-header-drawer-toggle"
            >
              {isDrawerOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Slide-in Drawer Container */}
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          {/* Backdrop Overlay */}
          <div
            className="fixed inset-0 bg-[#1A1F26]/60 backdrop-blur-xs transition-opacity duration-300"
            onClick={() => setIsDrawerOpen(false)}
          />

          {/* Drawer Sidebar */}
          <div className="relative ml-auto w-4/5 max-w-[320px] h-full bg-white shadow-2xl flex flex-col p-6 z-10 transition-transform duration-300 transform translate-x-0">
            {/* Drawer Header */}
            <div className="flex justify-between items-center border-b border-[#E2E6EA] pb-4 mb-6">
              <div className="flex items-center">
                <img
                  src="https://frosty-sun-568.linkyhost.com/?raw=true"
                  alt="YUKON INDIA Logo"
                  className="h-8 max-w-[140px] object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <button
                onClick={() => setIsDrawerOpen(false)}
                className="p-2 -mr-2 text-[#1A1F26] hover:bg-[#F5F7FA] active:bg-[#E2E6EA] rounded-lg transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                aria-label="Close navigation drawer"
                id="btn-drawer-close"
              >
                <X size={20} />
              </button>
            </div>

            {/* Links Stack */}
            <nav className="flex flex-col gap-1.5 flex-1">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsDrawerOpen(false)}
                    className={`flex items-center px-4 py-3 rounded-lg font-bold text-base transition-colors min-h-[48px] ${
                      isActive
                        ? 'bg-[#E8590C]/10 text-[#E8590C]'
                        : 'text-[#1A1F26] hover:bg-[#F5F7FA] active:bg-[#E2E6EA]'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Quick Action Block at standard footer of the drawer */}
            <div className="border-t border-[#E2E6EA] pt-6 flex flex-col gap-3">
              <button
                onClick={() => {
                  setIsDrawerOpen(false);
                  openEnquireModal('Drawer Immediate Quote');
                }}
                className="bg-gradient-to-r from-[#E8590C] to-[#E8590C] text-white font-extrabold text-sm py-3.5 rounded-lg flex items-center justify-center gap-2 shadow-sm min-h-[48px] cursor-pointer"
                id="cta-drawer-enquire"
              >
                <FileSpreadsheet size={16} />
                <span>Request Rate Quote</span>
              </button>
              
              <a
                href="tel:+918447512326"
                className="bg-[#0B3D62] hover:bg-[#11598C] text-white font-bold text-center py-3.5 rounded-lg flex items-center justify-center gap-2 shadow-sm min-h-[48px]"
                id="cta-drawer-call"
              >
                <Phone size={18} />
                <span>Call +91 84475 12326</span>
              </a>
              
              <a
                href="https://wa.me/918447512326"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-center py-3.5 rounded-lg flex items-center justify-center gap-2 shadow-sm min-h-[48px]"
                id="cta-drawer-whatsapp"
              >
                <WhatsAppIcon size={18} className="text-white fill-white" />
                <span>WhatsApp Live Chat</span>
              </a>
              
              <div className="text-center text-[10px] text-gray-500 font-bold uppercase tracking-wide mt-2">
                🇮🇳 Registered MSME Supplier
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

