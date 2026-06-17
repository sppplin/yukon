import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { Phone, Mail, MapPin, CheckCircle, ArrowRight, ShieldCheck, Clock } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Contact: React.FC = () => {
  const { addEnquiry } = useApp();
  const location = useLocation();
  const firstNameRef = useRef<HTMLInputElement>(null);

  // Set route metadata
  useEffect(() => {
    document.title = "Contact YUKON INDIA — Request a Quote";
  }, []);

  // Form focus hook for mobile action bars
  useEffect(() => {
    if (location.state?.focusForm) {
      setTimeout(() => {
        if (firstNameRef.current) {
          firstNameRef.current.focus();
        }
      }, 400);
    }
  }, [location.state]);

  // Form states
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    companyName: '',
    category: 'Glassware',
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState(false);

  // Form validation handler
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!form.firstName.trim()) {
      newErrors.firstName = 'First Name is required.';
    }
    if (!form.lastName.trim()) {
      newErrors.lastName = 'Last Name is required.';
    }
    
    const cleanPhone = form.phone.replace(/\s+/g, '');
    if (!cleanPhone) {
      newErrors.phone = 'Phone number is required.';
    } else if (cleanPhone.length < 10) {
      newErrors.phone = 'Please enter a valid phone number (min 10 digits).';
    }

    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      addEnquiry({
        firstName: form.firstName,
        lastName: form.lastName,
        phone: form.phone,
        email: form.email,
        companyName: form.companyName || 'N/A',
        category: form.category,
        message: form.message
      });
      setSuccess(true);
      setForm({
        firstName: '',
        lastName: '',
        phone: '',
        email: '',
        companyName: '',
        category: 'Glassware',
        message: ''
      });

      // Reset success state after a while
      setTimeout(() => setSuccess(false), 9000);
    }
  };

  return (
    <main className="flex-1 w-full text-left" id="main-content-contact">
      {/* Contact Banner Header */}
      <section className="bg-gradient-to-br from-[#0B3D62] to-[#11598C] text-white py-14 px-4 text-center border-b-4 border-[#E8590C] select-none">
        <div className="max-w-4xl mx-auto flex flex-col gap-4">
          <span className="text-[11px] font-bold tracking-widest text-[#F2A900] uppercase bg-white/10 px-3.5 py-1.5 rounded-full w-max mx-auto border border-white/10">
            manufacturer since 1993
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight" id="contact-banner-heading">
            Let's Build the Future of Science, Together
          </h1>
          <p className="text-gray-200 text-sm md:text-base leading-relaxed max-w-2xl mx-auto font-medium" id="contact-banner-subheading">
            Whether you're setting up a new lab, upgrading equipment, or looking for a reliable partner — we're just a message away.
          </p>
        </div>
      </section>

      {/* Info Cards and Enquiry Form */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* 3 Info Cards Grid */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="flex flex-col gap-1 border-b border-gray-200 pb-3 mb-2 select-none">
              <span className="text-xs font-bold text-[#E8590C] tracking-wide uppercase">CORPORATE HEADQUARTERS</span>
              <h2 className="text-xl md:text-2xl font-black text-[#0B3D62]">Contact Details</h2>
            </div>

            {/* Card 1: Phone */}
            <a
              href="tel:+918447512326"
              className="bg-white border border-[#E2E6EA] p-5 rounded-xl shadow-xs hover:shadow-md transition-all flex gap-4 text-left"
              id="contact-card-phone"
            >
              <div className="p-3.5 bg-[#E8590C]/10 text-[#E8590C] rounded-lg shrink-0 h-max select-none">
                <Phone size={22} />
              </div>
              <div className="flex flex-col select-none">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wide">Phone Number</span>
                <span className="text-[#0B3D62] font-extrabold text-sm md:text-base mt-2 hover:text-[#11598C] transition-colors">
                  +91 8447512326
                </span>
                <span className="text-[11px] text-gray-500 font-medium mt-1">Available on Call / WhatsApp</span>
              </div>
            </a>

            {/* Card 2: Email */}
            <a
              href="mailto:yukonindia45@gmail.com"
              className="bg-white border border-[#E2E6EA] p-5 rounded-xl shadow-xs hover:shadow-md transition-all flex gap-4 text-left"
              id="contact-card-email"
            >
              <div className="p-3.5 bg-[#11598C]/10 text-[#11598C] rounded-lg shrink-0 h-max select-none">
                <Mail size={22} />
              </div>
              <div className="flex flex-col overflow-hidden select-none">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wide">Business Mail</span>
                <span className="text-[#0B3D62] font-extrabold text-sm md:text-base mt-2 hover:text-[#11598C] transition-colors break-all">
                  yukonindia45@gmail.com
                </span>
                <span className="text-[11px] text-gray-500 font-medium mt-1">Direct Procurement Response</span>
              </div>
            </a>

            {/* Card 3: Address */}
            <div
              className="bg-white border border-[#E2E6EA] p-5 rounded-xl shadow-xs hover:shadow-md transition-all flex gap-4 text-left"
              id="contact-card-address"
            >
              <div className="p-3.5 bg-[#0B3D62]/10 text-[#0B3D62] rounded-lg shrink-0 h-max select-none">
                <MapPin size={22} />
              </div>
              <div className="flex flex-col select-none">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wide">Factory Address</span>
                <span className="text-[#1A1F26] font-medium text-xs leading-relaxed mt-2 uppercase tracking-wide">
                  264, Gali No-5, Raghunathpuri, Baghu, Ghaziabad, Uttar Pradesh – 201001
                </span>
                <span className="text-[11px] text-gray-500 font-bold mt-2 text-[#0B3D62] flex items-center gap-1">
                  <Clock size={11} />
                  <span>Mon - Sat (9:00 AM - 6:00 PM)</span>
                </span>
              </div>
            </div>

            {/* Info Quality trust badge */}
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 text-left flex gap-3 select-none">
              <ShieldCheck className="text-emerald-600 shrink-0 mt-0.5" size={20} />
              <div className="flex flex-col gap-1">
                <span className="text-xs font-bold text-[#0B3D62]">ISO 9001:2015 Manufacturing</span>
                <p className="text-[11px] text-gray-500 leading-normal">
                  All transactions and quotation calculations are regulated according to global safety and quality standards since 1993.
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-8 w-full">
            <div
              className="bg-white border border-[#E2E6EA] rounded-2xl p-6 md:p-8 shadow-sm"
              id="contact-enquiry-form"
            >
              <div className="border-b border-[#E2E6EA] pb-3 mb-6 select-none flex flex-col gap-1">
                <span className="text-xs font-bold text-[#E8590C] tracking-wide uppercase">FAST QUOTATION PRODUCER</span>
                <h2 className="text-xl md:text-2xl font-black text-[#0B3D62]">Send B2b Enquiry</h2>
              </div>

              {success ? (
                <div className="bg-[#1E8E5A]/10 border border-[#1E8E5A]/20 p-8 rounded-xl text-center flex flex-col items-center gap-4">
                  <div className="p-4 bg-[#1E8E5A] rounded-full text-white inline-block">
                    <CheckCircle size={44} />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-extrabold text-[#1E8E5A] text-xl">Enquiry Successful</h3>
                    <p className="text-sm font-bold text-gray-700 max-w-md mx-auto">
                      Thank you. Our team will contact you within 24 hours.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="flex flex-col gap-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* First Name */}
                    <div className="flex flex-col gap-1">
                      <label htmlFor="contact-firstname" className="text-xs font-bold text-[#1A1F26] uppercase tracking-wider">
                        First Name *
                      </label>
                      <input
                        type="text"
                        id="contact-firstname"
                        ref={firstNameRef}
                        placeholder="Enter first name"
                        value={form.firstName}
                        onChange={(e) => {
                          setForm({ ...form, firstName: e.target.value });
                          if (e.target.value) setErrors((prev) => ({ ...prev, firstName: '' }));
                        }}
                        className={`w-full bg-[#F5F7FA] border ${errors.firstName ? 'border-red-500 ring-1 ring-red-500' : 'border-[#E2E6EA]'} rounded-lg p-3 text-sm font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E8590C] min-h-[44px] transition-all`}
                      />
                      {errors.firstName && (
                        <span className="text-xs text-red-500 font-medium">{errors.firstName}</span>
                      )}
                    </div>

                    {/* Last Name */}
                    <div className="flex flex-col gap-1">
                      <label htmlFor="contact-lastname" className="text-xs font-bold text-[#1A1F26] uppercase tracking-wider">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        id="contact-lastname"
                        placeholder="Enter last name"
                        value={form.lastName}
                        onChange={(e) => {
                          setForm({ ...form, lastName: e.target.value });
                          if (e.target.value) setErrors((prev) => ({ ...prev, lastName: '' }));
                        }}
                        className={`w-full bg-[#F5F7FA] border ${errors.lastName ? 'border-red-500 ring-1 ring-red-500' : 'border-[#E2E6EA]'} rounded-lg p-3 text-sm font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E8590C] min-h-[44px] transition-all`}
                      />
                      {errors.lastName && (
                        <span className="text-xs text-red-500 font-medium">{errors.lastName}</span>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Phone */}
                    <div className="flex flex-col gap-1">
                      <label htmlFor="contact-phone" className="text-xs font-bold text-[#1A1F26] uppercase tracking-wider">
                        Phone *
                      </label>
                      <input
                        type="tel"
                        id="contact-phone"
                        placeholder="Enter 10-digit mobile phone"
                        value={form.phone}
                        onChange={(e) => {
                          setForm({ ...form, phone: e.target.value });
                          if (e.target.value) setErrors((prev) => ({ ...prev, phone: '' }));
                        }}
                        className={`w-full bg-[#F5F7FA] border ${errors.phone ? 'border-red-500 ring-1 ring-red-500' : 'border-[#E2E6EA]'} rounded-lg p-3 text-sm font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E8590C] min-h-[44px] transition-all`}
                      />
                      {errors.phone && (
                        <span className="text-xs text-red-500 font-medium">{errors.phone}</span>
                      )}
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-1">
                      <label htmlFor="contact-email" className="text-xs font-bold text-[#1A1F26] uppercase tracking-wider">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="contact-email"
                        placeholder="buyer@institution.org (optional)"
                        value={form.email}
                        onChange={(e) => {
                          setForm({ ...form, email: e.target.value });
                          if (e.target.value) setErrors((prev) => ({ ...prev, email: '' }));
                        }}
                        className={`w-full bg-[#F5F7FA] border ${errors.email ? 'border-red-500 ring-1 ring-red-500' : 'border-[#E2E6EA]'} rounded-lg p-3 text-sm font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E8590C] min-h-[44px] transition-all`}
                      />
                      {errors.email && (
                        <span className="text-xs text-red-500 font-medium">{errors.email}</span>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Company Name */}
                    <div className="flex flex-col gap-1">
                      <label htmlFor="contact-company" className="text-xs font-bold text-[#1A1F26] uppercase tracking-wider">
                        Company Name / Institution
                      </label>
                      <input
                        type="text"
                        id="contact-company"
                        placeholder="e.g. Priori Biotech (optional)"
                        value={form.companyName}
                        onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                        className="w-full bg-[#F5F7FA] border border-[#E2E6EA] rounded-lg p-3 text-sm font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E8590C] min-h-[44px] transition-all"
                      />
                    </div>

                    {/* Dropdown Product Category */}
                    <div className="flex flex-col gap-1">
                      <label htmlFor="contact-category" className="text-xs font-bold text-[#1A1F26] uppercase tracking-wider">
                        Product Category
                      </label>
                      <select
                        id="contact-category"
                        value={form.category}
                        onChange={(e) => setForm({ ...form, category: e.target.value })}
                        className="w-full bg-[#F5F7FA] border border-[#E2E6EA] rounded-lg p-3 text-sm font-bold text-[#1A1F26] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E8590C] min-h-[44px] transition-all cursor-pointer"
                      >
                        <option value="Glassware">Glassware</option>
                        <option value="Plasticware">Plasticware</option>
                        <option value="Instruments">Instruments</option>
                        <option value="Chemicals & Reagents">Chemicals & Reagents</option>
                        <option value="Educational Supplies">Educational Supplies</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div className="flex flex-col gap-1">
                    <label htmlFor="contact-message" className="text-xs font-bold text-[#1A1F26] uppercase tracking-wider">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      placeholder="Write your brief procurement description here..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full bg-[#F5F7FA] border border-[#E2E6EA] rounded-lg p-3 text-sm font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E8590C] transition-all"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    id="form-contact-submit"
                    className="w-full bg-[#E8590C] hover:bg-[#D44F0B] active:scale-95 text-white font-extrabold py-4 rounded-lg text-base shadow hover:shadow-md transition-all duration-150 min-h-[44px] flex items-center justify-center gap-2 mt-2 cursor-pointer"
                  >
                    <span>Submit Enquiry</span>
                    <ArrowRight size={16} />
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </section>

      {/* Map Embed Box */}
      <section className="w-full h-80 sm:h-96 md:h-[480px] bg-[#E2E6EA] relative select-none shadow-inner border-t border-b border-[#E2E6EA]">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3500.5693435677!2d77.4432135!3d28.6726135!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cf1bc62fcf7db%3A0xe53ef311059f77f9!2sBaghu%2C%20Ghaziabad%2C%20Uttar%20Pradesh%20201001!5e0!3m2!1sen!2sin!4v1718501234567!5m2!1sen!2sin"
          className="w-full h-full border-0"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer"
          title="Ghaziabad, Uttar Pradesh - YUKON INDIA Manufacturer Location Pin"
        />
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md rounded-xl p-4 shadow-md max-w-xs border border-[#E2E6EA] hidden sm:block">
          <div className="flex items-center gap-2 text-[#0B3D62] font-black tracking-tight text-sm mb-1 uppercase">
            <MapPin size={16} className="text-[#E8590C]" />
            <span>YUKON INDIA Factory</span>
          </div>
          <p className="text-[11px] text-[#1A1F26] leading-relaxed font-semibold uppercase">
            264, Gali No-5, Raghunathpuri, Baghu, Ghaziabad, Uttar Pradesh – 201001
          </p>
        </div>
      </section>
    </main>
  );
};
