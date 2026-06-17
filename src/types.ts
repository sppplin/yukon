export interface Enquiry {
  id: string;
  firstName?: string;
  lastName?: string;
  name?: string; // Standardized for brief home quick form
  phone: string;
  email?: string;
  companyName?: string;
  category: string;
  message?: string;
  submittedAt: string;
}

export interface Testimonial {
  id: string;
  firstName: string;
  lastName: string;
  companyName: string;
  rating: number;
  message: string;
  submittedAt: string;
}

export interface ProductItem {
  id: string;
  name: string;
  iconName: string; // lucide icon identifier
  imageSrc?: string;
}

export interface ProductCategory {
  id: string;
  title: string;
  items: ProductItem[];
}
