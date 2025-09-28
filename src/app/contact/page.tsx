import { Metadata } from 'next';
import ContactPageClient from './ContactPageClient';

export const metadata: Metadata = {
  title: 'Contact Us | Naanal Psych Hub - Get in Touch',
  description: 'Contact Naanal Psych Hub for child psychology services, counselling, parent coaching, and mental health support in Chennai.',
  keywords: 'contact, child psychologist, therapy booking, mental health consultation, Chennai',
};

export default function ContactPage() {
  return <ContactPageClient />;
}