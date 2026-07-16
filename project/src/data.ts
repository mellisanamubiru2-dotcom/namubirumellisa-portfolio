import {
  Home,
  Building2,
  TreePine,
  Square,
  Link2,
  Sparkles,
  Columns3,
  ShieldCheck,
  Wrench,
  CloudRain,
  PenTool,
  Award,
  Gem,
  Infinity as InfinityIcon,
  DollarSign,
  Zap,
  MapPin,
  MessageSquare,
  Smile,
  type LucideIcon,
} from 'lucide-react';

export const COMPANY = {
  name: 'Greenleaf Fence Co.',
  phone: '(405) 555-0142',
  phoneHref: 'tel:+14055550142',
  email: 'hello@greenleaftfenceco.com',
  address: '1420 Industrial Blvd, Oklahoma City, OK 73108',
  hours: 'Mon–Fri 7am–6pm · Sat 8am–4pm',
  license: 'OK LIC #F-2847 · Insured & Bonded',
};

export interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const services: Service[] = [
  { icon: Home, title: 'Residential Fencing', description: 'Custom fences that elevate your home\'s curb appeal and security.' },
  { icon: Building2, title: 'Commercial Fencing', description: 'Durable, professional solutions for businesses and commercial properties.' },
  { icon: TreePine, title: 'Wood Fences', description: 'Natural cedar and treated pine — timeless warmth and privacy.' },
  { icon: Square, title: 'Vinyl Fences', description: 'Low-maintenance vinyl that never needs painting or staining.' },
  { icon: Link2, title: 'Chain Link', description: 'Cost-effective, secure fencing built to handle any terrain.' },
  { icon: Sparkles, title: 'Aluminum', description: 'Sleek, modern aluminum that mimics wrought iron without the rust.' },
  { icon: Columns3, title: 'Iron Fences', description: 'Hand-forged ornamental iron for elegance that lasts generations.' },
  { icon: ShieldCheck, title: 'Privacy Fences', description: 'Solid panels that block wind, noise, and prying eyes completely.' },
  { icon: Gem, title: 'Automatic Gates', description: 'Motorized driveway gates with smart access and keypad entry.' },
  { icon: Wrench, title: 'Fence Repair', description: 'Fast, reliable repairs for leaning posts, broken panels, and gates.' },
  { icon: CloudRain, title: 'Storm Damage Repair', description: 'Oklahoma weather is tough. We restore storm-damaged fences fast.' },
  { icon: PenTool, title: 'Custom Fence Design', description: 'One-of-a-kind fence designs tailored to your property and style.' },
];

export interface Reason {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const reasons: Reason[] = [
  { icon: Award, title: 'Experienced Installers', description: 'Our crews have 15+ years of specialized fence installation experience.' },
  { icon: Gem, title: 'Premium Materials', description: 'We source top-grade lumber, vinyl, and metal — never the cheap stuff.' },
  { icon: InfinityIcon, title: 'Lifetime Workmanship Warranty', description: 'We stand behind every install for as long as you own your home.' },
  { icon: DollarSign, title: 'Transparent Pricing', description: 'Detailed quotes with no hidden fees. The price we quote is the price you pay.' },
  { icon: Zap, title: 'Fast Turnaround', description: 'Most residential projects are completed in just 1–3 days.' },
  { icon: MapPin, title: 'Locally Owned', description: 'Born and raised in OKC. We treat your property like it\'s our own.' },
  { icon: MessageSquare, title: 'Excellent Communication', description: 'Text, call, or email — you\'ll always know exactly where your project stands.' },
  { icon: Smile, title: '100% Satisfaction Guarantee', description: 'We don\'t leave until you\'re completely thrilled with your new fence.' },
];

export interface FenceType {
  name: string;
  image: string;
  description: string;
  features: string[];
  startingPrice: string;
}

export const fenceTypes: FenceType[] = [
  {
    name: 'Cedar Wood',
    image: 'https://images.pexels.com/photos/2595806/pexels-photo-2595806.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    description: 'Naturally beautiful and resistant to rot, cedar is the gold standard for Oklahoma wood fencing.',
    features: ['Natural rot resistance', 'Stains beautifully', '15-year lifespan'],
    startingPrice: '$28/ft',
  },
  {
    name: 'White Vinyl Privacy',
    image: 'https://images.pexels.com/photos/12504734/pexels-photo-12504734.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    description: 'Maintenance-free vinyl that stays pristine for decades without painting or staining.',
    features: ['Zero maintenance', 'Won\'t fade or yellow', '50-year warranty'],
    startingPrice: '$42/ft',
  },
  {
    name: 'Black Aluminum',
    image: 'https://images.pexels.com/photos/33255/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    description: 'Modern powder-coated aluminum that delivers the look of wrought iron without the upkeep.',
    features: ['Never rusts', 'Powder-coated finish', 'Pool-code certified'],
    startingPrice: '$38/ft',
  },
  {
    name: 'Ornamental Iron',
    image: 'https://images.pexels.com/photos/534220/pexels-photo-534220.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    description: 'Hand-forged iron fencing for the ultimate in security, elegance, and property value.',
    features: ['Hand-welded joints', 'Custom finials', 'Generational durability'],
    startingPrice: '$55/ft',
  },
  {
    name: 'Galvanized Chain Link',
    image: 'https://images.pexels.com/photos/897651/pexels-photo-897651.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    description: 'Practical, affordable, and secure — perfect for large properties and commercial use.',
    features: ['Rust-resistant coating', 'Budget-friendly', '20-year lifespan'],
    startingPrice: '$15/ft',
  },
  {
    name: 'Treated Pine Privacy',
    image: 'https://images.pexels.com/photos/113726/pexels-photo-113726.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    description: 'Pressure-treated pine panels for a solid privacy barrier at an honest price.',
    features: ['Pressure-treated', 'Full privacy', 'Stain-ready surface'],
    startingPrice: '$24/ft',
  },
];

export interface GalleryItem {
  image: string;
  title: string;
  location: string;
  category: string;
}

export const galleryItems: GalleryItem[] = [
  {
    image: 'https://images.pexels.com/photos/2595806/pexels-photo-2595806.jpeg?auto=compress&cs=tinysrgb&w=900&h=700&fit=crop',
    title: 'Cedar Privacy Fence',
    location: 'Edmond, OK',
    category: 'Wood',
  },
  {
    image: 'https://images.pexels.com/photos/12504734/pexels-photo-12504734.jpeg?auto=compress&cs=tinysrgb&w=900&h=700&fit=crop',
    title: 'Vinyl Estate Fence',
    location: 'Norman, OK',
    category: 'Vinyl',
  },
  {
    image: 'https://images.pexels.com/photos/33255/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=900&h=700&fit=crop',
    title: 'Black Aluminum Perimeter',
    location: 'Oklahoma City, OK',
    category: 'Aluminum',
  },
  {
    image: 'https://images.pexels.com/photos/534220/pexels-photo-534220.jpeg?auto=compress&cs=tinysrgb&w=900&h=700&fit=crop',
    title: 'Ornamental Iron Entry',
    location: 'Mustang, OK',
    category: 'Iron',
  },
  {
    image: 'https://images.pexels.com/photos/113726/pexels-photo-113726.jpeg?auto=compress&cs=tinysrgb&w=900&h=700&fit=crop',
    title: 'Pine Privacy Installation',
    location: 'Yukon, OK',
    category: 'Wood',
  },
  {
    image: 'https://images.pexels.com/photos/897651/pexels-photo-897651.jpeg?auto=compress&cs=tinysrgb&w=900&h=700&fit=crop',
    title: 'Commercial Chain Link',
    location: 'Midwest City, OK',
    category: 'Chain Link',
  },
];

export interface Testimonial {
  name: string;
  location: string;
  avatar: string;
  rating: number;
  text: string;
}

export const testimonials: Testimonial[] = [
  {
    name: 'Sarah Mitchell',
    location: 'Edmond, OK',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    rating: 5,
    text: 'We couldn\'t believe how quickly everything was completed. Our new cedar fence completely transformed our backyard. The crew was professional, clean, and courteous from start to finish.',
  },
  {
    name: 'James Carter',
    location: 'Norman, OK',
    avatar: 'https://images.pexels.com/photos/220457/pexels-photo-220457.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    rating: 5,
    text: 'Our neighbors keep asking who installed our fence. The black aluminum looks incredible and the craftsmanship is second to none. Worth every penny.',
  },
  {
    name: 'Amanda Rodriguez',
    location: 'Oklahoma City, OK',
    avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    rating: 5,
    text: 'Professional from start to finish. The quote was detailed and honest — no surprises. They showed up on time, finished early, and cleaned up like they were never here.',
  },
  {
    name: 'Michael Thompson',
    location: 'Yukon, OK',
    avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    rating: 5,
    text: 'After the May storm tore up our old fence, Greenleaf had a new vinyl fence up in two days. The financing made it painless. Couldn\'t recommend them more highly.',
  },
  {
    name: 'Jennifer Walsh',
    location: 'Moore, OK',
    avatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    rating: 5,
    text: 'The ornamental iron gate they custom-designed for our driveway is absolutely stunning. It looks like it belongs on a luxury estate. True artisans.',
  },
  {
    name: 'David Nguyen',
    location: 'Mustang, OK',
    avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    rating: 5,
    text: 'I called four fence companies before choosing Greenleaf. They were the only ones who actually listened to what I wanted. The result exceeded my expectations.',
  },
];

export interface FAQ {
  question: string;
  answer: string;
}

export const faqs: FAQ[] = [
  {
    question: 'How long does installation take?',
    answer: 'Most residential fence installations are completed in 1–3 days, depending on the size and terrain of your property. Larger commercial projects may take up to a week. We\'ll give you an exact timeline with your quote.',
  },
  {
    question: 'Do you offer financing?',
    answer: 'Yes. We offer flexible financing options with 0% APR for qualified customers. We\'ll walk you through the options during your free consultation so you can choose the plan that fits your budget.',
  },
  {
    question: 'What fencing materials last longest?',
    answer: 'Vinyl and aluminum are the longest-lasting options — both can exceed 30–50 years with virtually no maintenance. Cedar wood, when properly stained and sealed, typically lasts 15–20 years. Ornamental iron can last generations.',
  },
  {
    question: 'Do you provide free estimates?',
    answer: 'Absolutely. Every estimate is 100% free with no obligation. We\'ll visit your property, take measurements, discuss your options, and provide a detailed written quote — usually within 24 hours.',
  },
  {
    question: 'Can you replace an existing fence?',
    answer: 'Yes, fence replacement is one of our most common services. We handle the complete tear-down and removal of your old fence, then install the new one — often in the same week.',
  },
];

export interface ServiceArea {
  name: string;
  x: number;
  y: number;
  description: string;
}

export const serviceAreas: ServiceArea[] = [
  { name: 'Oklahoma City', x: 48, y: 52, description: 'Our home base and largest service area.' },
  { name: 'Edmond', x: 46, y: 30, description: 'Serving all of north OKC metro.' },
  { name: 'Norman', x: 50, y: 74, description: 'Full coverage south of the city.' },
  { name: 'Moore', x: 48, y: 62, description: 'Fast response times throughout Moore.' },
  { name: 'Yukon', x: 28, y: 50, description: 'Proudly serving the western suburbs.' },
  { name: 'Mustang', x: 30, y: 62, description: 'Reliable fencing for Mustang residents.' },
  { name: 'Midwest City', x: 68, y: 50, description: 'Eastern metro coverage you can count on.' },
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export const processSteps: ProcessStep[] = [
  {
    number: '01',
    title: 'Free Consultation',
    description: 'We visit your property, listen to your goals, and help you choose the perfect fence style and material for your budget.',
    icon: MessageSquare,
  },
  {
    number: '02',
    title: 'Custom Quote',
    description: 'Within 24 hours you\'ll receive a detailed, itemized quote with transparent pricing — no hidden fees, no surprises.',
    icon: PenTool,
  },
  {
    number: '03',
    title: 'Professional Installation',
    description: 'Our experienced crews arrive on schedule and install your fence with precision craftsmanship and zero mess left behind.',
    icon: Wrench,
  },
  {
    number: '04',
    title: 'Final Walkthrough',
    description: 'We walk the entire project with you, make any final adjustments, and don\'t leave until you\'re 100% satisfied.',
    icon: Smile,
  },
];
