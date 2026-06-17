import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { X, Check, ArrowRight, ShieldCheck, Mail, Phone } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const EnquireModal: React.FC = () => {
  const { isEnquireModalOpen, closeEnquireModal, selectedProduct, addEnquiry } = useApp();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    businessOption: 'Laboratory Glassware',
    message: '',
  });

  const [isSuccess, setIsSuccess] = useState(false);

  // Sync selectedProduct with business option if matched or place in message
  useEffect(() => {
    if (selectedProduct) {
      // Find matching categories or default
      const defaultCategories = [
        'Laboratory Glassware',
        'Laboratory Plasticware',
        'Educational Scientific Supplies',
        'Consumables & Lab Accessories',
        'Instruments & Diagnostic Reagents',
      ];

      const matchedCategory = defaultCategories.find(
        (cat) =>
          cat.toLowerCase().includes(selectedProduct.toLowerCase()) ||
          selectedProduct.toLowerCase().includes(cat.toLowerCase())
      );

      setFormData((prev) => ({
        ...prev,
        businessOption: matchedCategory || prev.businessOption,
        message: `Hi, I am interested in seeking pricing/customisation details for "${selectedProduct}". Please share trade quotation context and terms.`,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        message: '',
      }));
    }
  }, [selectedProduct, isEnquireModalOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Log the enquiry to the global AppContext so it saves in localStorage nicely!
    addEnquiry({
      name: formData.name || 'Anonymous Enquirer',
      phone: formData.phone || 'Not Specified',
      email: formData.email || '',
      companyName: 'Instant Pop-up Lead',
      category: formData.businessOption,
      message: formData.message || `General enquiry regarding ${formData.businessOption}`,
    });

    // Toggle nice success visual screen inside the popup
    setIsSuccess(true);

    // After 2.3 seconds, trigger automatic redirect sequence to the /contact page
    setTimeout(() => {
      setIsSuccess(false);
      closeEnquireModal();
      // Navigate to contact and scroll gracefully
      navigate('/contact');
      // Set a short delay and look for the main query contact box
      setTimeout(() => {
        const contactFormSection = document.getElementById('contact-form-section');
        if (contactFormSection) {
          contactFormSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 300);
    }, 2300);
  };

  const businessOptions = [
    'Laboratory Glassware',
    'Laboratory Plasticware',
    'Educational Scientific Supplies',
    'Consumables & Lab Accessories',
    'Instruments & Diagnostic Reagents',
    'Custom Glassware Blowing Services',
  ];

  return (
    <AnimatePresence>
      {isEnquireModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Blur background overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeEnquireModal}
            className="fixed inset-0 bg-[#0A192F]/65 backdrop-blur-sm"
          />

          {/* Core modal popup content card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: 'spring', duration: 0.4 }}
            className="relative bg-white rounded-2xl w-[92%] max-w-[410px] md:max-w-[430px] shadow-2xl z-50 overflow-hidden border border-[#E2E6EA] mx-auto"
            id="enquiry-modal-container"
          >
            {/* Header portion */}
            <div className="bg-gradient-to-r from-[#0B3D62] to-[#11598C] text-white p-4 sm:p-5 select-none relative">
              <div className="flex flex-col gap-0.5">
                <span className="text-[10px] sm:text-[11px] text-[#F2A900] font-black uppercase tracking-wider flex items-center gap-1.5">
                  <ShieldCheck size={13} className="text-[#F2A900]" />
                  <span>Trade Rate Quote Request</span>
                </span>
                <h3 className="text-sm sm:text-base md:text-lg font-black tracking-tight" id="modal-title-header font-sans">
                  {selectedProduct ? 'Get Quote for This Product' : 'Enquire With Yukon India'}
                </h3>
              </div>

              {/* Close Button element */}
              <button
                onClick={closeEnquireModal}
                className="absolute top-3.5 right-3.5 sm:top-5 sm:right-5 text-white/80 hover:text-white p-1 rounded-full hover:bg-white/10 transition-all duration-200 hover:rotate-90 cursor-pointer min-h-[32px] min-w-[32px] flex items-center justify-center"
                aria-label="Dismiss enquiry popup"
                id="close-enquiry-modal-btn"
              >
                <X size={18} />
              </button>
            </div>

            {/* Success visual overlay */}
            {isSuccess ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-6 sm:p-8 text-center flex flex-col items-center justify-center gap-4 bg-white"
                style={{ minHeight: '340px' }}
              >
                <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 shadow-sm border border-emerald-200 animate-bounce">
                  <Check size={30} className="stroke-[3]" />
                </div>
                <div className="flex flex-col gap-2 mt-2">
                  <h4 className="font-black text-base sm:text-lg text-emerald-800" id="success-message-header">
                    Thanks For Submitting!
                  </h4>
                  <p className="text-xs text-gray-500 font-semibold leading-relaxed max-w-xs mx-auto">
                    Your enquiry was logged successfully. We are now redirecting you to our contact page with primary helpdesk coordinates.
                  </p>
                </div>
                {/* Visual loading indicator line */}
                <div className="w-24 h-1 bg-emerald-100 rounded-full overflow-hidden mt-3">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 1.8, ease: 'easeInOut' }}
                    className="h-full bg-[#10B981]"
                  />
                </div>
              </motion.div>
            ) : (
              /* Slim input form */
              <form onSubmit={handleSubmit} className="p-4 sm:p-6 flex flex-col gap-3.5 text-left">
                {/* Dynamic alert box highlighting "No fields required / mandatory" */}
                <div className="bg-[#0B3D62]/5 border-l-4 border-[#0B3D62] p-2.5 rounded-r-lg text-[10px] sm:text-[11px] text-[#0B3D62] font-semibold flex flex-col gap-0.5">
                  <span className="flex items-center gap-1">✨ Quick Quote Access</span>
                  <span className="text-gray-500 font-medium font-mono">Submit instantly. All fields are optional.</span>
                </div>

                {/* Selected context if exists */}
                {selectedProduct && (
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-2.5 text-xs text-amber-900 font-bold flex flex-col gap-0.5">
                    <span className="text-[9px] text-amber-600 uppercase font-black">INTERESTED PRODUCT:</span>
                    <span className="truncate">{selectedProduct}</span>
                  </div>
                )}

                {/* 1. Name Input */}
                <div className="flex flex-col gap-1">
                  <label htmlFor="pop-name" className="text-[10px] sm:text-[11px] font-black text-gray-500 uppercase tracking-wider">
                    Your Full Name
                  </label>
                  <input
                    type="text"
                    id="pop-name"
                    placeholder="e.g. Dr. Rajesh Sharma (Optional)"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-[#F5F7FA] border border-[#E2E6EA] rounded-lg px-3 py-2 text-xs sm:text-sm font-semibold text-gray-800 placeholder-gray-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B3D62]/20 focus:border-[#0B3D62] transition-all min-h-[38px] sm:min-h-[42px]"
                  />
                </div>

                {/* 2. Phone Input */}
                <div className="flex flex-col gap-1">
                  <label htmlFor="pop-phone" className="text-[10px] sm:text-[11px] font-black text-gray-500 uppercase tracking-wider">
                    WhatsApp or Contact Number
                  </label>
                  <input
                    type="tel"
                    id="pop-phone"
                    placeholder="e.g. +91 98765 43210 (Optional)"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-[#F5F7FA] border border-[#E2E6EA] rounded-lg px-3 py-2 text-xs sm:text-sm font-semibold text-gray-800 placeholder-gray-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B3D62]/20 focus:border-[#0B3D62] transition-all min-h-[38px] sm:min-h-[42px]"
                  />
                </div>

                {/* 3. Business / Product Option Dropdown */}
                <div className="flex flex-col gap-1">
                  <label htmlFor="pop-option" className="text-[10px] sm:text-[11px] font-black text-gray-500 uppercase tracking-wider">
                    Item Category Range
                  </label>
                  <select
                    id="pop-option"
                    value={formData.businessOption}
                    onChange={(e) => setFormData({ ...formData, businessOption: e.target.value })}
                    className="w-full bg-[#F5F7FA] border border-[#E2E6EA] rounded-lg px-3 py-2 text-xs sm:text-sm font-bold text-[#0B3D62] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B3D62]/20 focus:border-[#0B3D62] transition-all cursor-pointer min-h-[38px] sm:min-h-[42px]"
                  >
                    {businessOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                {/* 4. Message details */}
                <div className="flex flex-col gap-1">
                  <label htmlFor="pop-message" className="text-[10px] sm:text-[11px] font-black text-gray-500 uppercase tracking-wider">
                    Specific Requirements or Custom Sizes
                  </label>
                  <textarea
                    id="pop-message"
                    rows={2.5}
                    placeholder="Specify sizing, quantity, capacities, or institutional delivery requirements..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-[#F5F7FA] border border-[#E2E6EA] rounded-lg px-3 py-2 text-xs sm:text-sm font-semibold text-gray-800 placeholder-gray-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B3D62]/20 focus:border-[#0B3D62] transition-all resize-none"
                  />
                </div>

                {/* Action button */}
                <button
                  type="submit"
                  id="pop-submit-btn"
                  className="w-full bg-[#E8590C] hover:bg-[#D44F0B] active:scale-95 text-white font-extrabold py-3.5 rounded-lg shadow-md hover:shadow-lg transition-all duration-150 flex items-center justify-center gap-2 mt-1 cursor-pointer min-h-[44px]"
                >
                  <span className="text-xs sm:text-sm tracking-wide">Submit Instant Enquiry</span>
                  <ArrowRight size={15} />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
