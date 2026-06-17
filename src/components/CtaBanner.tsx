import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, ShieldCheck } from 'lucide-react';

export const CtaBanner: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="bg-gradient-to-br from-[#0B3D62] to-[#11598C] text-white py-14 px-4 select-none relative overflow-hidden rounded-2xl my-8 max-w-7xl mx-auto shadow-lg border border-[#E2E6EA]/10">
      {/* Subtle modern abstract grid design on background */}
      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]" />
      
      <div className="relative max-w-4xl mx-auto text-center flex flex-col items-center gap-6">
        {/* Trust badge */}
        <div className="flex items-center gap-1.5 bg-white/10 backdrop-blur-md rounded-full px-4 py-1.5 text-xs text-[#F2A900] border border-white/10 font-bold tracking-wider uppercase">
          <ShieldCheck size={14} className="text-[#F2A900]" />
          <span>IndiaMART Verified Top Supplier</span>
        </div>

        {/* Content */}
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight max-w-3xl">
          Precision Laboratory Solutions for Modern Science
        </h2>
        
        <p className="text-gray-200 text-sm md:text-base leading-relaxed max-w-2xl font-medium">
          Providing high-quality laboratory glassware, plasticware, and scientific equipment trusted by research institutions, universities, and industries across India.
        </p>

        {/* Action Button */}
        <button
          onClick={() => navigate('/contact')}
          className="bg-[#E8590C] hover:bg-[#D44F0B] active:scale-95 text-white font-extrabold text-base px-8 py-3.5 rounded-lg shadow-md hover:shadow-lg transition-all flex items-center gap-2 mt-2 min-h-[44px]"
          id="cta-solutions-contact"
        >
          <span>Contact Us</span>
          <ChevronRight size={18} />
        </button>
      </div>
    </section>
  );
};
