import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Phone, Mail, Award, CheckCircle, Star, ArrowRight, MessageSquare, Briefcase } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { WHY_CHOOSE_US, PRODUCT_OVERVIEW, INDUSTRIES_WE_SERVE } from '../data';
import { LucideIcon } from '../components/Icons';
import { CtaBanner } from '../components/CtaBanner';

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const { testimonials, addEnquiry, addTestimonial, openEnquireModal } = useApp();

  // Route title & meta description setup
  useEffect(() => {
    document.title = 'YUKON INDIA — Laboratory Glassware, Plasticware & Instruments Supplier';
  }, []);

  // Form states
  const [quickEnquiry, setQuickEnquiry] = useState({ name: '', phone: '', category: 'Glassware' });
  const [enquirySuccess, setEnquirySuccess] = useState(false);
  const [enquiryErrors, setEnquiryErrors] = useState({ name: '', phone: '' });

  const [reviewForm, setReviewForm] = useState({ firstName: '', lastName: '', companyName: '', message: '' });
  const [reviewSuccess, setReviewSuccess] = useState(false);
  const [reviewErrors, setReviewErrors] = useState({ firstName: '', lastName: '', companyName: '', message: '' });

  // Handle Quick Enquiry submit
  const handleQuickEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let hasErrors = false;
    const errors = { name: '', phone: '' };

    if (!quickEnquiry.name.trim()) {
      errors.name = 'Full Name is required.';
      hasErrors = true;
    }
    // Simple Indian phone standard check
    const cleanPhone = quickEnquiry.phone.replace(/\s+/g, '');
    if (!cleanPhone) {
      errors.phone = 'Phone number is required.';
      hasErrors = true;
    } else if (cleanPhone.length < 10) {
      errors.phone = 'Please enter a valid phone number (min 10 digits).';
      hasErrors = true;
    }

    setEnquiryErrors(errors);

    if (!hasErrors) {
      addEnquiry({
        name: quickEnquiry.name,
        phone: quickEnquiry.phone,
        category: quickEnquiry.category,
        message: 'Quick enquiry from home page hero section.'
      });
      setEnquirySuccess(true);
      setQuickEnquiry({ name: '', phone: '', category: 'Glassware' });
      
      // Auto dismiss success statement
      setTimeout(() => setEnquirySuccess(false), 8000);
    }
  };

  // Handle Review submit
  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let hasErrors = false;
    const errors = { firstName: '', lastName: '', companyName: '', message: '' };

    if (!reviewForm.firstName.trim()) {
      errors.firstName = 'First Name is required.';
      hasErrors = true;
    }
    if (!reviewForm.lastName.trim()) {
      errors.lastName = 'Last Name is required.';
      hasErrors = true;
    }
    if (!reviewForm.companyName.trim()) {
      errors.companyName = 'Institution/Company is required.';
      hasErrors = true;
    }
    if (!reviewForm.message.trim()) {
      errors.message = 'Please write a review message.';
      hasErrors = true;
    }

    setReviewErrors(errors);

    if (!hasErrors) {
      addTestimonial({
        firstName: reviewForm.firstName,
        lastName: reviewForm.lastName,
        companyName: reviewForm.companyName,
        rating: 5,
        message: reviewForm.message
      });
      setReviewSuccess(true);
      setReviewForm({ firstName: '', lastName: '', companyName: '', message: '' });
      
      // Auto dismiss success statement
      setTimeout(() => setReviewSuccess(false), 8000);
    }
  };

  return (
    <main className="flex-1 w-full text-left" id="main-content-home">
      {/* 1. Hero Section */}
      <section className="bg-[#F5F7FA] border-b border-[#E2E6EA] py-12 lg:py-20 px-4 relative overflow-hidden">
        {/* Decorative laboratory grid pattern background */}
        <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: "radial-gradient(#0B3D62 1.5px, transparent 1px)", backgroundSize: "24px 24px" }} />
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
          
          {/* Hero text */}
          <div className="lg:col-span-7 flex flex-col items-start gap-4">
            <span className="bg-[#0B3D62]/10 text-[#0B3D62] text-[12px] font-bold px-3 py-1.5 rounded-full select-none flex items-center gap-1">
              <Award size={13} className="text-[#E8590C]" />
              <span className="tracking-wider uppercase">TRUSTED SINCE 1993 • ISO 9001:2015</span>
            </span>
            
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-[#0B3D62]" id="hero-headline">
              Innovation For Tomorrow
            </h1>
            
            <p className="text-lg sm:text-xl font-bold text-[#11598C] tracking-wide" id="hero-subhead">
              Equipping Labs For The Next Generation
            </p>
            
            <p className="text-base text-[#1A1F26] leading-relaxed max-w-2xl font-medium" id="hero-supporting">
              From Traditional Glassware to Advanced Instrumentation, We Evolve With Science.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 mt-2 w-full sm:w-auto">
              <button
                onClick={() => {
                  const quickForm = document.getElementById('homepage-quick-enquiry');
                  if (quickForm) quickForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }}
                className="bg-[#E8590C] hover:bg-[#D44F0B] text-white font-extrabold px-6 py-3.5 rounded-lg transition-colors flex items-center gap-2 text-sm shadow min-h-[44px]"
                id="cta-hero-enquire"
              >
                <span>Get Best Quote</span>
                <ArrowRight size={16} />
              </button>
              <a
                href="tel:+918447512326"
                className="border-2 border-[#0B3D62] text-[#0B3D62] hover:bg-[#0B3D62]/5 font-bold px-6 py-3.5 rounded-lg transition-colors flex items-center justify-center gap-2 text-sm min-h-[44px]"
                id="cta-hero-call"
              >
                <Phone size={16} />
                <span>Call Now</span>
              </a>
            </div>

            {/* Trust strip */}
            <div className="border-t border-gray-300 pt-6 mt-4 w-full flex flex-col sm:flex-row gap-4 sm:gap-6 text-xs text-[#0B3D62] opacity-90 font-bold select-none">
              <div className="flex items-center gap-1.5">
                <CheckCircle size={14} className="text-[#1E8E5A]" />
                <span>30+ Years of Experience</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle size={14} className="text-[#1E8E5A]" />
                <span>ISO 9001 Certified</span>
              </div>
              <div className="flex items-center gap-1.5 leading-tight">
                <CheckCircle size={14} className="text-[#1E8E5A]" />
                <span>Trusted by DU, JNU, Dabur & Patanjali</span>
              </div>
            </div>
          </div>

          {/* Quick Enquiry Card */}
          <div className="lg:col-span-5 w-full">
            <div
              className="bg-white border border-[#E2E6EA] rounded-xl p-6 shadow-md"
              id="homepage-quick-enquiry"
            >
              <div className="flex flex-col gap-1.5 mb-5 select-none border-b border-[#E2E6EA] pb-3">
                <span className="text-[12px] font-bold text-[#E8590C] tracking-wide uppercase">
                  Fast Quotation Response
                </span>
                <h3 className="text-xl font-bold text-[#0B3D62]">
                  Quick Enquiry
                </h3>
              </div>

              {enquirySuccess ? (
                <div className="bg-[#1E8E5A]/10 border border-[#1E8E5A]/20 p-5 rounded-lg text-center flex flex-col items-center gap-3">
                  <CheckCircle size={40} className="text-[#1E8E5A]" />
                  <p className="text-sm font-bold text-[#1E8E5A]">
                    Thank you. Our team will contact you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleQuickEnquirySubmit} className="flex flex-col gap-4">
                  {/* Name field */}
                  <div className="flex flex-col gap-1">
                    <label htmlFor="quick-name" className="text-xs font-bold text-[#1A1F26] uppercase tracking-wider">
                      Name *
                    </label>
                    <input
                      type="text"
                      id="quick-name"
                      placeholder="Enter your full name"
                      value={quickEnquiry.name}
                      onChange={(e) => {
                        setQuickEnquiry({ ...quickEnquiry, name: e.target.value });
                        if (e.target.value) setEnquiryErrors((prev) => ({ ...prev, name: '' }));
                      }}
                      className={`w-full bg-[#F5F7FA] border ${enquiryErrors.name ? 'border-red-500 ring-1 ring-red-500' : 'border-[#E2E6EA]'} rounded-lg p-3 text-sm font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E8590C] min-h-[44px] transition-all`}
                    />
                    {enquiryErrors.name && (
                      <span className="text-xs text-red-500 font-medium">{enquiryErrors.name}</span>
                    )}
                  </div>

                  {/* Phone field */}
                  <div className="flex flex-col gap-1">
                    <label htmlFor="quick-phone" className="text-xs font-bold text-[#1A1F26] uppercase tracking-wider">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      id="quick-phone"
                      placeholder="Enter 10-digit phone number"
                      value={quickEnquiry.phone}
                      onChange={(e) => {
                        setQuickEnquiry({ ...quickEnquiry, phone: e.target.value });
                        if (e.target.value) setEnquiryErrors((prev) => ({ ...prev, phone: '' }));
                      }}
                      className={`w-full bg-[#F5F7FA] border ${enquiryErrors.phone ? 'border-red-500 ring-1 ring-red-500' : 'border-[#E2E6EA]'} rounded-lg p-3 text-sm font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E8590C] min-h-[44px] transition-all`}
                    />
                    {enquiryErrors.phone && (
                      <span className="text-xs text-red-500 font-medium">{enquiryErrors.phone}</span>
                    )}
                  </div>

                  {/* Dropdown Category */}
                  <div className="flex flex-col gap-1">
                    <label htmlFor="quick-category" className="text-xs font-bold text-[#1A1F26] uppercase tracking-wider">
                      Product Interested In
                    </label>
                    <select
                      id="quick-category"
                      value={quickEnquiry.category}
                      onChange={(e) => setQuickEnquiry({ ...quickEnquiry, category: e.target.value })}
                      className="w-full bg-[#F5F7FA] border border-[#E2E6EA] rounded-lg p-3 text-sm font-bold text-[#1A1F26] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E8590C] min-h-[44px] transition-all cursor-pointer"
                    >
                      <option value="Glassware">Glassware</option>
                      <option value="Plasticware">Plasticware</option>
                      <option value="Instruments">Instruments</option>
                      <option value="Chemicals & Reagents">Chemicals & Reagents</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  {/* Submit button */}
                  <button
                    type="submit"
                    id="form-hero-quick-submit"
                    className="w-full bg-[#E8590C] hover:bg-[#D44F0B] active:scale-95 text-white font-extrabold py-3.5 rounded-lg shadow transition-all min-h-[44px] mt-2 flex justify-center items-center"
                  >
                    Submit Enquiry
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </section>

      {/* 2. About YUKON INDIA */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Visual placeholder representing quality brand */}
          <div className="lg:col-span-5 relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-[#0B3D62] to-[#E8590C] rounded-2xl blur-lg opacity-20 group-hover:opacity-30 transition duration-500" />
            <div className="relative bg-white border border-[#E2E6EA] p-4 rounded-2xl shadow-sm overflow-hidden flex flex-col gap-4">
              <img
                src="/src/assets/images/hero_modern_lab_1781695658771.jpg"
                alt="Yukon India Laboratory Production"
                className="w-full h-64 object-cover rounded-xl"
                referrerPolicy="no-referrer"
              />
              <div className="flex gap-4 justify-between border-t border-gray-100 pt-3 text-left">
                <div>
                  <span className="text-[#0B3D62] font-black text-2xl">30+</span>
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-wide">Years Excellence</p>
                </div>
                <div>
                  <span className="text-[#0B3D62] font-black text-2xl">100%</span>
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-wide">ISO Certified</p>
                </div>
                <div>
                  <span className="text-[#0B3D62] font-black text-2xl">500+</span>
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-wide">Precious Clients</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="flex flex-col gap-1">
              <span className="text-[#E8590C] text-[12px] font-bold tracking-wider uppercase">
                ESTABLISHED 1993
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#0B3D62]">
                About YUKON INDIA
              </h2>
              <div className="h-1 w-20 bg-[#E8590C] rounded-full mt-1" />
            </div>

            <div className="flex flex-col gap-4 text-[#1A1F26] text-sm md:text-base leading-relaxed font-medium">
              <p>
                YUKON INDIA is a leading manufacturer and supplier of high-quality laboratory consumables, specializing in laboratory glassware and plasticware solutions for scientific, industrial, research, educational, and healthcare applications. Backed by advanced manufacturing practices and stringent quality control, we offer durable and accurate laboratory products trusted by laboratories, research institutions, pharmaceutical companies, educational organisations, and industrial facilities across India.
              </p>
              <p>
                At YUKON INDIA, customer satisfaction is the core of our business — superior-quality products, competitive pricing, timely delivery, and professional support build long-term relationships with every client we serve.
              </p>
            </div>
            
            <div className="mt-2 text-left">
              <button
                onClick={() => navigate('/contact')}
                className="border-2 border-[#0B3D62] text-[#0B3D62] hover:bg-[#0B3D62] hover:text-white font-extrabold px-6 py-3 rounded-lg text-sm duration-150 transition-all min-h-[44px]"
                id="cta-about-more"
              >
                Learn More & Contact
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Why Choose Us */}
      <section className="bg-gray-50 py-16 px-4 border-y border-[#E2E6EA]">
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          <div className="text-center flex flex-col items-center gap-2">
            <span className="text-[#0B3D62] text-[12px] font-bold tracking-wider uppercase bg-white px-3 py-1.5 rounded-full border border-[#E2E6EA]">
              OUR OFF-MARKET STANDARDS
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0B3D62]">
              Why Choose Us
            </h2>
            <div className="h-1 w-16 bg-[#E8590C] rounded-full mt-1" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_US.map((card) => (
              <div
                key={card.id}
                className="bg-white border border-[#E2E6EA] rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5"
              >
                <div className="p-3 bg-[#0B3D62]/5 text-[#0B3D62] rounded-lg w-max mb-4">
                  <LucideIcon name={card.iconName} size={24} className="text-[#0B3D62]" />
                </div>
                <h3 className="text-lg font-bold text-[#0B3D62] mb-2">
                  {card.title}
                </h3>
                <p className="text-gray-600 text-xs md:text-sm leading-relaxed font-medium">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Our Products Overview */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <div className="flex flex-col gap-10">
          <div className="text-left flex flex-col gap-2">
            <span className="text-[#E8590C] text-[12px] font-bold tracking-wider uppercase">
              RELIABLE LABWARE SUPPLIES
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0B3D62]">
              Our Products Overview
            </h2>
            <div className="h-1 w-20 bg-[#E8590C] rounded-full mt-1" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRODUCT_OVERVIEW.map((product) => (
              <div
                key={product.id}
                className="bg-white border border-[#E2E6EA] rounded-xl p-5 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="p-4 bg-[#E8590C]/5 rounded-xl w-max mb-5 text-[#E8590C]">
                    <LucideIcon name={product.iconName} size={30} />
                  </div>
                  <h3 className="text-lg font-bold text-[#0B3D62] mb-2">
                    {product.title}
                  </h3>
                  <p className="text-gray-600 text-xs md:text-sm leading-relaxed mb-6 font-medium">
                    {product.description}
                  </p>
                </div>

                <button
                  onClick={() => openEnquireModal(product.title)}
                  className="w-full border border-[#0B3D62] text-[#0B3D62] hover:bg-[#0B3D62] hover:text-white font-bold py-2.5 rounded-lg text-sm transition-all duration-150 min-h-[44px] flex items-center justify-center gap-1.5 cursor-pointer"
                  id={`cta-overview-enquire-${product.id}`}
                >
                  <span>Enquire Now</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Custom CTA Banner component */}
      <div className="px-4">
        <CtaBanner />
      </div>

      {/* 6. Industries We Serve */}
      <section className="py-16 bg-gray-50 border-y border-[#E2E6EA] px-4">
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          <div className="text-center flex flex-col items-center gap-2">
            <span className="text-[#0B3D62] text-[12px] font-bold tracking-wider uppercase bg-white px-3 py-1.5 rounded-full border border-[#E2E6EA]">
              INDISPENSABLE SECTORS
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0B3D62]">
              Industries We Serve
            </h2>
            <div className="h-1 w-16 bg-[#E8590C] rounded-full mt-1" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDUSTRIES_WE_SERVE.map((industry) => (
              <div
                key={industry.id}
                className="bg-white border border-[#E2E6EA] rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-200 flex gap-4"
              >
                <div className="p-3 bg-[#11598C]/5 text-[#11598C] rounded-xl shrink-0 h-max">
                  <LucideIcon name={industry.iconName} size={24} />
                </div>
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-bold text-base text-[#0B3D62] leading-snug">
                    {industry.title}
                  </h3>
                  <p className="text-gray-600 text-xs md:text-sm leading-relaxed font-normal">
                    {industry.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Trusted Institutions & Clients Slider */}
      <section className="py-16 bg-white px-4 border-b border-[#E2E6EA] text-center overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col gap-8">
          <div className="flex flex-col gap-1 text-center">
            <span className="text-[#E8590C] text-[11px] sm:text-[12px] font-black tracking-widest uppercase mb-1">
              PROUD MANUFACTURING PARTNERS
            </span>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-[#0B3D62] tracking-tight">
              Our Precious Clients & Corporates
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 font-semibold max-w-2xl mx-auto mt-1 leading-relaxed">
              Trusted by leading government departments, premium educational institutions, research labs, and major healthcare organizations across India.
            </p>
          </div>
          
          {/* Premium Logo Swiper Container */}
          <div className="relative w-full overflow-hidden py-6 px-2 bg-gradient-to-b from-gray-50/50 to-gray-50 rounded-2xl border border-gray-150 shadow-sm">
            {/* Left & Right ambient fade elements for high-end mask look */}
            <div className="absolute inset-y-0 left-0 w-12 sm:w-24 bg-gradient-to-r from-white via-white/80 to-transparent z-10 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-12 sm:w-24 bg-gradient-to-l from-white via-white/80 to-transparent z-10 pointer-events-none" />
            
            {/* Infinite moving row */}
            <div className="flex gap-4 sm:gap-6 animate-marquee">
              {/* Multiplying instances slightly to guarantee seamless visual tiling */}
              {[
                { id: '8', url: 'https://yukonindia.com/wp-content/uploads/2026/06/8-150x150.png', name: 'Academic Client logo 8' },
                { id: '9', url: 'https://yukonindia.com/wp-content/uploads/2026/06/9-150x150.png', name: 'Industrial partner logo 9' },
                { id: '4', url: 'https://yukonindia.com/wp-content/uploads/2026/06/4-1-150x150.png', name: 'Research lab partner logo 4' },
                { id: '3', url: 'https://yukonindia.com/wp-content/uploads/2026/06/3-1-150x150.png', name: 'Corporate client logo 3' },
                { id: '11', url: 'https://yukonindia.com/wp-content/uploads/2026/06/11-150x150.png', name: 'Medical facility logo 11' },
                { id: '13', url: 'https://yukonindia.com/wp-content/uploads/2026/06/13-150x150.png', name: 'Educational institute logo 13' },
                { id: '10', url: 'https://yukonindia.com/wp-content/uploads/2026/06/10-150x150.png', name: 'Advanced lab partner logo 10' }
              ].concat([
                { id: '8_dup', url: 'https://yukonindia.com/wp-content/uploads/2026/06/8-150x150.png', name: 'Academic Client logo 8' },
                { id: '9_dup', url: 'https://yukonindia.com/wp-content/uploads/2026/06/9-150x150.png', name: 'Industrial partner logo 9' },
                { id: '4_dup', url: 'https://yukonindia.com/wp-content/uploads/2026/06/4-1-150x150.png', name: 'Research lab partner logo 4' },
                { id: '3_dup', url: 'https://yukonindia.com/wp-content/uploads/2026/06/3-1-150x150.png', name: 'Corporate client logo 3' },
                { id: '11_dup', url: 'https://yukonindia.com/wp-content/uploads/2026/06/11-150x150.png', name: 'Medical facility logo 11' },
                { id: '13_dup', url: 'https://yukonindia.com/wp-content/uploads/2026/06/13-150x150.png', name: 'Educational institute logo 13' },
                { id: '10_dup', url: 'https://yukonindia.com/wp-content/uploads/2026/06/10-150x150.png', name: 'Advanced lab partner logo 10' }
              ]).concat([
                { id: '8_dup2', url: 'https://yukonindia.com/wp-content/uploads/2026/06/8-150x150.png', name: 'Academic Client logo 8' },
                { id: '9_dup2', url: 'https://yukonindia.com/wp-content/uploads/2026/06/9-150x150.png', name: 'Industrial partner logo 9' },
                { id: '4_dup2', url: 'https://yukonindia.com/wp-content/uploads/2026/06/4-1-150x150.png', name: 'Research lab partner logo 4' },
                { id: '3_dup2', url: 'https://yukonindia.com/wp-content/uploads/2026/06/3-1-150x150.png', name: 'Corporate client logo 3' },
                { id: '11_dup2', url: 'https://yukonindia.com/wp-content/uploads/2026/06/11-150x150.png', name: 'Medical facility logo 11' },
                { id: '13_dup2', url: 'https://yukonindia.com/wp-content/uploads/2026/06/13-150x150.png', name: 'Educational institute logo 13' },
                { id: '10_dup2', url: 'https://yukonindia.com/wp-content/uploads/2026/06/10-150x150.png', name: 'Advanced lab partner logo 10' }
              ]).map((logo, index) => (
                <div
                  key={`${logo.id}-${index}`}
                  className="bg-white border border-[#E2E6EA] p-4 rounded-xl shadow-xs hover:shadow-md hover:border-[#E8590C]/35 transition-all duration-300 w-[110px] h-[110px] sm:w-[130px] sm:h-[130px] flex items-center justify-center shrink-0 group cursor-pointer"
                >
                  <img
                    src={logo.url}
                    alt={logo.name}
                    className="max-w-[85%] max-h-[85%] object-contain transition-transform duration-300 group-hover:scale-108"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Testimonials & Share Experience */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Testimonial listings */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-left">
            <div className="flex flex-col gap-1.5">
              <span className="text-[#0B3D62] text-[12px] font-bold tracking-wider uppercase">
                B2B TESTIMONIAL FEEDBACK
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#0B3D62]">
                Client Testimonials
              </h2>
              <p className="text-gray-500 text-xs md:text-sm font-medium">
                We value our clients' feedback — if you've worked with us, please share your experience below.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {testimonials.map((t) => (
                <div
                  key={t.id}
                  className="bg-white border border-[#E2E6EA] rounded-xl p-5 shadow-xs flex flex-col gap-3"
                >
                  <div className="flex justify-between items-center select-none">
                    <div className="flex flex-col">
                      <span className="font-extrabold text-sm text-[#0B3D62]">
                        {t.firstName} {t.lastName}
                      </span>
                      <span className="text-[11px] text-gray-500 font-bold uppercase tracking-wider flex items-center gap-1">
                        <Briefcase size={10} />
                        {t.companyName}
                      </span>
                    </div>
                    {/* Stars rating */}
                    <div className="flex items-center gap-0.5 text-[#F2A900]">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} fill="currentColor" />
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-700 text-xs md:text-sm leading-relaxed italic font-normal">
                    "{t.message}"
                  </p>
                  <span className="text-[10px] text-gray-400 self-end font-semibold">
                    Submitted on: {t.submittedAt}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Share Experience Form */}
          <div className="lg:col-span-5 w-full">
            <div
              className="bg-gray-50 border border-[#E2E6EA] rounded-xl p-6"
              id="experience-review-form"
            >
              <div className="border-b border-gray-300 pb-3 mb-5 select-none text-left flex flex-col gap-1">
                <span className="text-[11px] font-bold text-[#E8590C] tracking-wide uppercase">
                  LEAVE A REVIEW
                </span>
                <h3 className="text-lg font-bold text-[#0B3D62]">
                  Share Your Experience
                </h3>
              </div>

              {reviewSuccess ? (
                <div className="bg-[#1E8E5A]/10 border border-[#1E8E5A]/20 p-5 rounded-lg text-center flex flex-col items-center gap-3">
                  <CheckCircle size={40} className="text-[#1E8E5A]" />
                  <p className="text-sm font-bold text-[#1E8E5A]">
                    Thank you. Your review message has been added to our board!
                  </p>
                </div>
              ) : (
                <form onSubmit={handleReviewSubmit} className="flex flex-col gap-4 text-left">
                  <div className="grid grid-cols-2 gap-3">
                    {/* First Name */}
                    <div className="flex flex-col gap-1">
                      <label htmlFor="review-firstname" className="text-xs font-bold text-[#1A1F26] uppercase tracking-wider">
                        First Name *
                      </label>
                      <input
                        type="text"
                        id="review-firstname"
                        placeholder="John"
                        value={reviewForm.firstName}
                        onChange={(e) => {
                          setReviewForm({ ...reviewForm, firstName: e.target.value });
                          if (e.target.value) setReviewErrors((prev) => ({ ...prev, firstName: '' }));
                        }}
                        className={`w-full bg-white border ${reviewErrors.firstName ? 'border-red-500 ring-1 ring-red-500' : 'border-[#E2E6EA]'} rounded-lg p-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#E8590C] min-h-[44px]`}
                      />
                      {reviewErrors.firstName && (
                        <span className="text-[10px] text-red-500 font-medium">{reviewErrors.firstName}</span>
                      )}
                    </div>
                    {/* Last Name */}
                    <div className="flex flex-col gap-1">
                      <label htmlFor="review-lastname" className="text-xs font-bold text-[#1A1F26] uppercase tracking-wider">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        id="review-lastname"
                        placeholder="Doe"
                        value={reviewForm.lastName}
                        onChange={(e) => {
                          setReviewForm({ ...reviewForm, lastName: e.target.value });
                          if (e.target.value) setReviewErrors((prev) => ({ ...prev, lastName: '' }));
                        }}
                        className={`w-full bg-white border ${reviewErrors.lastName ? 'border-red-500 ring-1 ring-red-500' : 'border-[#E2E6EA]'} rounded-lg p-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#E8590C] min-h-[44px]`}
                      />
                      {reviewErrors.lastName && (
                        <span className="text-[10px] text-red-500 font-medium">{reviewErrors.lastName}</span>
                      )}
                    </div>
                  </div>

                  {/* Company Name */}
                  <div className="flex flex-col gap-1">
                    <label htmlFor="review-company" className="text-xs font-bold text-[#1A1F26] uppercase tracking-wider">
                      Company / Organization *
                    </label>
                    <input
                      type="text"
                      id="review-company"
                      placeholder="e.g. Priori Labs, JNU"
                      value={reviewForm.companyName}
                      onChange={(e) => {
                        setReviewForm({ ...reviewForm, companyName: e.target.value });
                        if (e.target.value) setReviewErrors((prev) => ({ ...prev, companyName: '' }));
                      }}
                      className={`w-full bg-white border ${reviewErrors.companyName ? 'border-red-500 ring-1 ring-red-500' : 'border-[#E2E6EA]'} rounded-lg p-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#E8590C] min-h-[44px]`}
                    />
                    {reviewErrors.companyName && (
                      <span className="text-[10px] text-red-500 font-medium">{reviewErrors.companyName}</span>
                    )}
                  </div>

                  {/* Message */}
                  <div className="flex flex-col gap-1">
                    <label htmlFor="review-message" className="text-xs font-bold text-[#1A1F26] uppercase tracking-wider">
                      Review Message *
                    </label>
                    <textarea
                      id="review-message"
                      rows={3}
                      placeholder="How has Yukon India helped your labs?"
                      value={reviewForm.message}
                      onChange={(e) => {
                        setReviewForm({ ...reviewForm, message: e.target.value });
                        if (e.target.value) setReviewErrors((prev) => ({ ...prev, message: '' }));
                      }}
                      className={`w-full bg-white border ${reviewErrors.message ? 'border-red-500 ring-1 ring-red-500' : 'border-[#E2E6EA]'} rounded-lg p-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#E8590C] min-h-[44px]`}
                    />
                    {reviewErrors.message && (
                      <span className="text-[10px] text-red-500 font-medium">{reviewErrors.message}</span>
                    )}
                  </div>

                  {/* Submit review */}
                  <button
                    type="submit"
                    id="form-review-submit"
                    className="w-full bg-[#0B3D62] hover:bg-[#11598C] text-white font-extrabold py-3 rounded-lg text-sm duration-150 min-h-[44px] flex items-center justify-center gap-1.5"
                  >
                    <MessageSquare size={16} />
                    <span>Post Review</span>
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </section>

      {/* 9. Final CTA */}
      <section className="bg-gradient-to-br from-[#0B3D62] to-[#1A1F26] text-white py-16 px-4 border-t-4 border-[#E8590C]">
        <div className="max-w-7xl mx-auto text-center flex flex-col items-center gap-6 select-none">
          <span className="text-xs text-[#F2A900] font-bold tracking-widest uppercase">
            ESTABLISHED IN 1993
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight" id="cta-final-heading">
            Let's Build the Future of Science, Together
          </h2>
          <p className="text-gray-300 text-sm sm:text-base max-w-2xl leading-relaxed" id="cta-final-body">
            Whether you're setting up a new lab, upgrading equipment, or looking for a reliable partner — we're just a message away.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg w-full mt-4">
            <a
              href="tel:+918447512326"
              className="bg-white/5 border border-white/10 hover:bg-white/10 p-4 rounded-xl flex items-center gap-3 transition-colors text-left"
              id="cta-final-phone"
            >
              <div className="p-3 bg-[#E8590C] text-white rounded-lg shrink-0">
                <Phone size={18} />
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-gray-400 font-bold uppercase tracking-wide">Speak Directly</span>
                <span className="text-sm font-bold text-white tracking-wide">+91 8447512326</span>
              </div>
            </a>
            
            <a
              href="mailto:yukonindia45@gmail.com"
              className="bg-white/5 border border-white/10 hover:bg-white/10 p-4 rounded-xl flex items-center gap-3 transition-colors text-left"
              id="cta-final-email"
            >
              <div className="p-3 bg-[#11598C] text-white rounded-lg shrink-0">
                <Mail size={18} />
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-gray-400 font-bold uppercase tracking-wide">Write an Email</span>
                <span className="text-sm font-bold text-white break-all">yukonindia45@gmail.com</span>
              </div>
            </a>
          </div>

          <button
            onClick={() => navigate('/contact')}
            className="bg-[#E8590C] hover:bg-[#D44F0B] active:scale-95 text-white font-extrabold px-8 py-4 rounded-lg text-base shadow hover:shadow-lg transition-all flex items-center gap-2 mt-4 min-h-[44px]"
            id="cta-final-enquire"
          >
            <span>Send Enquiry</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </section>
    </main>
  );
};
