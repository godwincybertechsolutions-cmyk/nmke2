import React from 'react';
import { Testimonial } from '../types';
import { QuoteIcon } from './IconComponents';

interface TestimonialCardProps {
  testimonial: Testimonial;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ testimonial }) => {
  return (
    <div className="bg-white p-8 rounded-lg shadow-md flex flex-col h-full">
      <div className="text-brand-orange/50 mb-4">
        <QuoteIcon />
      </div>
      <p className="text-gray-600 italic mb-6 flex-grow">"{testimonial.quote}"</p>
      <div className="mt-auto">
        <p className="font-bold text-gray-800">{testimonial.name}</p>
        <p className="text-sm text-gray-500">{testimonial.location}</p>
      </div>
    </div>
  );
};

export default TestimonialCard;
