import React from 'react';
import { Phone, FileText } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { WhatsAppIcon } from './Icons';
import { useApp } from '../context/AppContext';

export const MobileStickyBar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { openEnquireModal } = useApp();

  const handleEnquireScroll = (e: React.MouseEvent) => {
    e.preventDefault();
    openEnquireModal('General Quote (Mobile Bar)');
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#E2E6EA] md:hidden z-40 shadow-[0_-4px_12px_rgba(26,31,38,0.08)] select-none pb-[safe-area-inset-bottom]">
      <div className="flex h-14 w-full">
        {/* Button 1: Call */}
        <a
          href="tel:+918447512326"
          className="flex-1 flex flex-col items-center justify-center gap-0.5 text-[#0B3D62] active:bg-[#F5F7FA] border-r border-[#E2E6EA] font-semibold text-xs min-h-[44px]"
          id="cta-sticky-call"
        >
          <Phone size={18} className="text-[#0B3D62]" />
          <span>Call</span>
        </a>

        {/* Button 2: WhatsApp */}
        <a
          href="https://wa.me/918447512326"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex flex-col items-center justify-center gap-0.5 text-[#25D366] hover:text-[#20ba5a] active:bg-[#F5F7FA] border-r border-[#E2E6EA] font-semibold text-xs min-h-[44px]"
          id="cta-sticky-whatsapp"
        >
          <WhatsAppIcon size={18} className="text-[#25D366]" />
          <span>WhatsApp</span>
        </a>

        {/* Button 3: Enquire Now */}
        <button
          onClick={handleEnquireScroll}
          className="flex-1 bg-[#E8590C] hover:bg-[#D44F0B] active:bg-[#BF4305] text-white flex flex-col items-center justify-center gap-0.5 font-bold text-xs min-h-[44px]"
          id="cta-sticky-enquire"
        >
          <FileText size={18} />
          <span>Enquire Now</span>
        </button>
      </div>
    </div>
  );
};
