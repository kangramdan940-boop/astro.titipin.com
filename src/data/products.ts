import productsData from './dummy/products.json';
import faqsData from './dummy/faqs.json';
import categoriesData from './dummy/categories.json';
import testimonialsData from './dummy/testimonials.json';
import siteConfigData from './dummy/site-config.json';
import stepsData from './dummy/steps.json';
import userData from './dummy/user.json';
import cartData from './dummy/cart.json';
import ordersData from './dummy/orders.json';
import eventsData from './dummy/events.json';

// Types
export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  category: string;
  emoji: string;
  gradient: string;
  description: string;
  videoUrl: string;
  waMessage: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface FaqSection {
  category: string;
  items: FaqItem[];
}

export interface Category {
  id: string;
  name: string;
  emoji: string;
}

export interface Testimonial {
  id: number;
  name: string;
  city: string;
  rating: number;
  text: string;
  initial: string;
  gradient: string;
}

export interface Step {
  step: number;
  title: string;
  description: string;
  details: string[];
  gradient: string;
}

export interface User {
  id: string;
  name: string;
  phone: string;
  email: string;
  avatar: string;
  isLoggedIn: boolean;
}

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  fee: number;
  quantity: number;
  notes: string;
  emoji: string;
}

export interface Order {
  id: string;
  date: string;
  product: string;
  emoji: string;
  price: number;
  fee: number;
  ongkir: number;
  total: number;
  status: string;
  statusLabel: string;
  resi: string;
  ekspedisi: string;
}

export interface Event {
  id: string;
  name: string;
  location: string;
  startDate: string;
  endDate: string;
  status: string;
  maxDiscount: number;
  emoji: string;
}

export interface SiteConfig {
  siteName: string;
  tagline: string;
  description: string;
  url: string;
  waNumber: string;
  instagram: string;
  email: string;
  event: {
    name: string;
    startDate: string;
    endDate: string;
    location: string;
    totalBooths: number;
    maxDiscount: number;
    duration: number;
  };
  pricing: { range: string; fee: string }[];
  expeditions: string[];
  stats: { transactions: string; booths: string; maxDiscount: string };
}

// Exported data
export const products: Product[] = productsData as Product[];
export const faqs: FaqSection[] = faqsData as FaqSection[];
export const categories: Category[] = categoriesData as Category[];
export const testimonials: Testimonial[] = testimonialsData as Testimonial[];
export const siteConfig: SiteConfig = siteConfigData as SiteConfig;
export const steps: Step[] = stepsData as Step[];
export const user: User = userData as User;
export const cart: CartItem[] = cartData as CartItem[];
export const orders: Order[] = ordersData as Order[];
export const events: Event[] = eventsData as Event[];

// Helpers
export function formatPrice(price: number): string {
  return 'Rp ' + price.toLocaleString('id-ID');
}

export function getDiscount(original: number, price: number): number {
  return Math.round(((original - price) / original) * 100);
}

export function getWaLink(message: string): string {
  return `https://wa.me/${siteConfig.waNumber}?text=${encodeURIComponent(message)}`;
}
