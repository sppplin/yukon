import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { CheckCircle, X, Mail, Phone, ShoppingCart, MessageSquare, ShieldAlert } from 'lucide-react';
import { PRODUCT_CATEGORIES } from '../data';
import { LucideIcon } from '../components/Icons';
import { CtaBanner } from '../components/CtaBanner';
import { useApp } from '../context/AppContext';

export const Products: React.FC = () => {
  const { openEnquireModal } = useApp();
  const location = useLocation();

  // Set route metadata
  useEffect(() => {
    document.title = "Our Products — High-Quality Glassware, Plasticware & Reagents | YUKON INDIA";
  }, []);

  return (
    <main className="flex-1 w-full text-left" id="main-content-products">
      {/* Page Banner Header */}
      <section className="bg-[#0B3D62] text-white py-12 md:py-16 px-4 text-center select-none border-b-4 border-[#E8590C]">
        <div className="max-w-4xl mx-auto flex flex-col gap-3">
          <span className="text-[11px] font-bold tracking-widest text-[#F2A900] uppercase bg-white/10 px-3.5 py-1.5 rounded-full w-max mx-auto border border-white/10">
            manufacturer since 1993
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight" id="products-banner-title">
            Our Products
          </h1>
          <p className="text-gray-250 text-sm md:text-base leading-relaxed max-w-2xl mx-auto font-medium" id="products-banner-subtitle">
            High-quality Glassware, Plasticware, Instruments & Chemicals — trusted by India's top research institutions.
          </p>
        </div>
      </section>

      {/* Intro block */}
      <section className="py-12 px-4 max-w-4xl mx-auto text-center">
        <div className="flex flex-col gap-4">
          <h2 className="text-xl sm:text-2xl font-bold text-[#0B3D62]" id="products-intro-title">
            Trusted Laboratory Solutions for Every Industry
          </h2>
          <p className="text-gray-700 text-sm md:text-base leading-relaxed font-medium" id="products-intro-body">
            At YUKON INDIA, we manufacture and supply a comprehensive range of laboratory glassware, plasticware, scientific instruments, and consumables, designed for accuracy, durability, and consistent performance — trusted by universities, research labs, pharma companies, and industrial facilities across India.
          </p>
        </div>
      </section>

      {/* Product Categories Sections */}
      <section className="pb-16 px-4">
        <div className="max-w-7xl mx-auto flex flex-col gap-14">
          {PRODUCT_CATEGORIES.map((cat, index) => {
            return (
              <React.Fragment key={cat.id}>
                {/* Category block */}
                <div className="flex flex-col gap-6" id={`category-block-${cat.id}`}>
                  <div className="flex items-center gap-3 border-b border-[#E2E6EA] pb-3 select-none">
                    <span className="h-6 w-1.5 bg-[#E8590C] rounded-full" />
                    <h2 className="text-lg md:text-xl font-extrabold text-[#0B3D62] tracking-wider uppercase">
                      {cat.title}
                    </h2>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                    {cat.items.map((item) => (
                      <div
                        key={item.id}
                        className="bg-white border border-[#E2E6EA] rounded-xl overflow-hidden hover:shadow-md transition-all duration-200 flex flex-col justify-between"
                      >
                        {/* Image or Placeholder Box */}
                        <div className="bg-[#F5F7FA] aspect-square relative flex items-center justify-center p-3 overflow-hidden select-none border-b border-gray-100">
                          {item.imageSrc ? (
                            <img
                              src={item.imageSrc}
                              alt={item.name}
                              className="w-full h-full object-contain rounded-lg mix-blend-darken hover:scale-105 transition-transform duration-300"
                              referrerPolicy="no-referrer"
                            />
                          ) : (
                            <div className="flex flex-col items-center gap-1.5 text-slate-500 hover:scale-105 transition duration-200">
                              <div className="p-4 bg-white rounded-full shadow-xs text-slate-600">
                                <LucideIcon name={item.iconName} size={28} />
                              </div>
                              <span className="text-[10px] font-bold text-gray-500 tracking-wider">STUDIO SAMPLE</span>
                            </div>
                          )}
                          <div className="absolute top-2 left-2 bg-emerald-600 text-white text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider select-none shadow">
                            VERIFIED
                          </div>
                        </div>

                        {/* Text and CTA */}
                        <div className="p-4 flex flex-col flex-1 justify-between select-none">
                          <h3 className="font-extrabold text-sm md:text-base text-[#0B3D62] mb-4 text-left line-clamp-2 min-h-[40px] md:min-h-[48px]">
                            {item.name}
                          </h3>
                          
                          <button
                            onClick={() => openEnquireModal(item.name)}
                            id={`cta-product-enquire-${item.id}`}
                            className="w-full bg-[#E8590C] hover:bg-[#D44F0B] active:scale-95 text-white font-bold text-xs py-2.5 rounded-lg transition-transform min-h-[44px] flex items-center justify-center gap-1.5 shadow-sm"
                          >
                            <span>Enquire Now</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Inject CTA banner exactly after standard Glassware Category (which is index 0) */}
                {index === 0 && (
                  <div className="my-6">
                    <CtaBanner />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </section>
    </main>
  );
};
