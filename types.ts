// Fix: Import React to resolve namespace errors.
import React from 'react';

export interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
}

export type Theme = 'light' | 'dark';

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
}

export interface College {
  id: number;
  name: string;
  logo: React.FC<React.SVGProps<SVGSVGElement>>;
  description: string;
  courses: string[];
  nirfRank?: number;
}