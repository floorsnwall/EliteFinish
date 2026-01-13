
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  image: string;
  features: string[];
}

export interface Project {
  id: number;
  title: string;
  category: 'painting' | 'handyman';
  image: string;
  description: string;
}

export interface Review {
  id: number;
  name: string;
  role: string;
  comment: string;
  rating: number;
}

export interface AIResponse {
  advice: string;
  estimate: {
    min: number;
    max: number;
    timeline: string;
  };
  recommendations: string[];
}
