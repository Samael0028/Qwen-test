import { useState } from 'react'
import { 
  BookOpen, Code, Briefcase, GraduationCap, Upload, 
  CheckCircle, FileText, Search, ChevronDown, Menu, X, 
  Shield, Clock, Users, Star, Mail, Phone, MapPin
} from 'lucide-react'
import './App.css'

const universities = [
  { id: 'tu', name: 'Tribhuvan University (TU)', country: 'Nepal' },
  { id: 'ku', name: 'Kathmandu University (KU)', country: 'Nepal' },
  { id: 'pu', name: 'Pokhara University (PU)', country: 'Nepal' },
  { id: 'mu', name: 'Manmohan Technical University', country: 'Nepal' },
  { id: 'au', name: 'Agriculture and Forestry University', country: 'Nepal' },
  { id: 'uk-london', name: 'University of London', country: 'UK' },
  { id: 'uk-manchester', name: 'University of Manchester', country: 'UK' },
  { id: 'uk-birmingham', name: 'University of Birmingham', country: 'UK' },
  { id: 'au-melbourne', name: 'University of Melbourne', country: 'Australia' },
  { id: 'au-sydney', name: 'University of Sydney', country: 'Australia' },
  { id: 'my-malaya', name: 'University of Malaya', country: 'Malaysia' },
  { id: 'my-putra', name: 'Universiti Putra Malaysia', country: 'Malaysia' },
]

const services = [
  { icon: <FileText className="w-8 h-8" />, title: 'Report Writing & Case Studies', description: 'Professional reports, business case studies, and analytical documents tailored to your curriculum.', color: 'bg-blue-500' },
  { icon: <Code className="w-8 h-8" />, title: 'Technical Projects (IT/Engineering)', description: 'Software development, engineering projects, coding assignments, and technical documentation.', color: 'bg-indigo-500' },
  { icon: <Briefcase className="w-8 h-8" />, title: 'Business & Management Assignments', description: 'MBA, BBA assignments, marketing plans, financial analysis, and management case studies.', color: 'bg-purple-500' },
  { icon: <GraduationCap className="w-8 h-8" />, title: 'Thesis/Dissertation Consulting', description: 'End-to-end support for your research proposals, thesis writing, and dissertation formatting.', color: 'bg-pink-500' }
]

const pricingPlans = [
  { name: 'Basic', price: 'NPR 1,500', perPage: 'per page', features: ['Standard quality writing', 'Basic research', '7-day delivery', '1 revision', 'Email support'], popular: false },
  { name: 'Student-Friendly', price: 'NPR 2,500', perPage: 'per page', discount: '20% OFF for Students', features: ['Premium quality writing', 'In-depth research', '5-day delivery', '3 revisions', 'Priority support', 'Plagiarism report'], popular: true },
  { name: 'Premium', price: 'NPR 4,000', perPage: 'per page', features: ['Expert-level writing', 'Comprehensive research', '3-day delivery', 'Unlimited revisions', '24/7 support', 'Plagiarism report', 'Direct expert consultation'], popular: false }
]

const howItWorks = [
  { icon: <Upload className="w-12 h-12" />, step: '1', title: 'Submit Your Requirements', description: 'Upload your assignment brief, select your university, and specify your deadline.' },
  { icon: <Users className="w-12 h-12" />, step: '2', title: 'We Assign an Expert', description: 'Your project is matched with a subject matter expert from your field of study.' },
  { icon: <CheckCircle className="w-12 h-12" />, step: '3', title: 'Review & Revise', description: 'Receive your draft, review it, and request revisions if needed.' },
  { icon: <BookOpen className="w-12 h-12" />, step: '4', title: 'Final Delivery', description: 'Get your polished, plagiarism-free assignment ready for submission.' }
]

const faqs = [
  { question: 'Is the content plagiarism-free?', answer: 'Absolutely! All our work is written from scratch and goes through rigorous plagiarism checks. We provide a free plagiarism report with every order.' },
  { question: 'Do you cater to Nepali universities?', answer: 'Yes! We have extensive experience with Tribhuvan University (TU), Kathmandu University (KU), Pokhara University (PU), and other Nepali institutions, as well as foreign-affiliated colleges.' },
  { question: 'What if I need revisions?', answer: 'We offer free revisions based on your feedback. Our Student-Friendly plan includes 3 revisions, while Premium offers unlimited revisions.' },
  { question: 'How do I ensure my privacy?', answer: 'Your personal information and assignment details are kept 100% confidential. We never share your data with third parties.' },
  { question: 'Can I track my order progress?', answer: "Yes! You'll receive regular updates on your order status and can communicate directly with your assigned expert." }
]
