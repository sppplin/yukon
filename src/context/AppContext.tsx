import React, { createContext, useContext, useState, useEffect } from 'react';
import { Enquiry, Testimonial } from '../types';
import { INITIAL_TESTIMONIALS } from '../data';

interface AppContextType {
  enquiries: Enquiry[];
  testimonials: Testimonial[];
  addEnquiry: (enquiry: Omit<Enquiry, 'id' | 'submittedAt'>) => void;
  addTestimonial: (testimonial: Omit<Testimonial, 'id' | 'submittedAt'>) => void;
  isEnquireModalOpen: boolean;
  openEnquireModal: (productOrCategory?: string) => void;
  closeEnquireModal: () => void;
  selectedProduct: string;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [isEnquireModalOpen, setIsEnquireModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState('');

  // Load initial data
  useEffect(() => {
    const savedEnquiries = localStorage.getItem('yukon_enquiries');
    if (savedEnquiries) {
      setEnquiries(JSON.parse(savedEnquiries));
    }

    const savedTestimonials = localStorage.getItem('yukon_testimonials');
    if (savedTestimonials) {
      setTestimonials(JSON.parse(savedTestimonials));
    } else {
      setTestimonials(INITIAL_TESTIMONIALS);
    }
  }, []);

  const openEnquireModal = (productOrCategory?: string) => {
    setSelectedProduct(productOrCategory || '');
    setIsEnquireModalOpen(true);
  };

  const closeEnquireModal = () => {
    setIsEnquireModalOpen(false);
    setSelectedProduct('');
  };

  const addEnquiry = (newEnquiry: Omit<Enquiry, 'id' | 'submittedAt'>) => {
    const enquiry: Enquiry = {
      ...newEnquiry,
      id: `enquiry-${Date.now()}`,
      submittedAt: new Date().toISOString().split('T')[0],
    };
    const updated = [...enquiries, enquiry];
    setEnquiries(updated);
    localStorage.setItem('yukon_enquiries', JSON.stringify(updated));
    console.log('New B2B Lead logged successfully:', enquiry);
  };

  const addTestimonial = (newTestimonial: Omit<Testimonial, 'id' | 'submittedAt'>) => {
    const testimonial: Testimonial = {
      ...newTestimonial,
      id: `review-${Date.now()}`,
      submittedAt: new Date().toISOString().split('T')[0],
    };
    const updated = [...testimonials, testimonial];
    setTestimonials(updated);
    localStorage.setItem('yukon_testimonials', JSON.stringify(updated));
    console.log('New client review submitted:', testimonial);
  };

  return (
    <AppContext.Provider value={{
      enquiries,
      testimonials,
      addEnquiry,
      addTestimonial,
      isEnquireModalOpen,
      openEnquireModal,
      closeEnquireModal,
      selectedProduct
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
