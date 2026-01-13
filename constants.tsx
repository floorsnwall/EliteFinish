
import React from 'react';
import { Palette, Layers, Hammer, CheckCircle, Shield, Clock } from 'lucide-react';
import { Service, Project, Review } from './types';

export const SERVICES: Service[] = [
  {
    id: 'luxury-finish',
    title: 'Luxury Interior Finish',
    description: 'Bespoke interior surfaces and cabinet refinishing that revitalizes your home with premium quality high-end finishes.',
    icon: 'Palette',
    image: 'https://images.unsplash.com/photo-1562664377-709f2c337eb2?auto=format&fit=crop&q=80&w=800',
    features: ['Cabinet Resurfacing', 'Designer Color Palettes', 'Smooth Drywall Finish', 'Luxury Lacquers']
  },
  {
    id: 'handyman',
    title: 'Expert Handyman Service',
    description: 'Reliable high-end repairs and home improvements handled with absolute precision and care.',
    icon: 'Hammer',
    image: 'https://images.unsplash.com/photo-1505798577917-a65157d3320a?auto=format&fit=crop&q=80&w=800',
    features: ['Custom Millwork', 'Fixture Upgrades', 'Precision Patching', 'Home Optimization']
  },
  {
    id: 'exterior-finish',
    title: 'Elite Exterior Protection',
    description: 'Complete protection and curb appeal enhancement using specialized high-durability outdoor coating systems.',
    icon: 'Shield',
    image: 'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&q=80&w=800',
    features: ['Luxury Facade Coatings', 'Wood Preservation', 'Pressure Cleaning', 'Weather Armor']
  }
];

export const PORTFOLIO: Project[] = [
  {
    id: 1,
    title: 'Modern Master Suite',
    category: 'painting',
    image: 'https://images.unsplash.com/photo-1615876234886-fd9a39faa97f?auto=format&fit=crop&q=80&w=800',
    description: 'Three-tone luxury color scheme with accent walls and high-gloss ceiling detail.'
  },
  {
    id: 2,
    title: 'Custom Accent Trim',
    category: 'handyman',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800',
    description: 'Handcrafted wall paneling and precision trim installation.'
  },
  {
    id: 3,
    title: 'Kitchen Cabinet Overhaul',
    category: 'painting',
    image: 'https://images.unsplash.com/photo-1556911223-e153e99660ed?auto=format&fit=crop&q=80&w=800',
    description: 'Professional luxury spray finish in deep charcoal with brass hardware.'
  },
  {
    id: 4,
    title: 'Bespoke Molding Repair',
    category: 'handyman',
    image: 'https://images.unsplash.com/photo-1507089947368-19c1da97753c?auto=format&fit=crop&q=80&w=800',
    description: 'Meticulous repair of intricate period trim and crown molding.'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'Homeowner',
    comment: 'The team was incredibly meticulous. My luxury finishes look brand new, and the attention to detail is unmatched!',
    rating: 5
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'Interior Designer',
    comment: 'Elite Finish is my go-to for high-end project prep. Their technical skill in repairs is extraordinary.',
    rating: 5
  }
];

export const ICON_MAP: Record<string, any> = {
  Palette,
  Layers,
  Hammer,
  CheckCircle,
  Shield,
  Clock
};
