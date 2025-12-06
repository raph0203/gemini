
import type React from 'react';

export interface ServiceItem {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export interface PortfolioItem {
  imageUrl: string;
  title: string;
  category: string;
  description: string;
  key?: string;
}
