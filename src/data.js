import {
  Bone, Activity, HeartPulse, Dumbbell, Brain, Baby, Footprints, Hand, Waves, Zap,
  Accessibility, ShieldCheck, ParkingCircle, Users, Stethoscope, Clock, Award, Sparkles,
} from 'lucide-react';



export const SITE = {
  name: 'Sanjeevani Physio',
  fullName: 'Sanjeevani Physiotherapy & Rehabilitation Centre',
  phone: '+91 98765 43210',
  email: 'info@sanjeevaniphysio.in',
  address: '2nd Floor, Orchid Plaza, College Road, Nashik, Maharashtra 422005',
  hours: ['Mon to Sat: 8:00 am to 8:00 pm', 'Sunday: 9:00 am to 1:00 pm'],
  social: { Facebook: '#', Instagram: '#', LinkedIn: '#', YouTube: '#' },
};

export const NAV = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About us' },
  { to: '/contact', label: 'Contact us' },
];

export const STATS = [
  { value: '12+', label: 'years of practice' },
  { value: '8,500', label: 'patients treated' },
  { value: '94%', label: 'report less pain by week 4' },
  { value: '6', label: 'specialist clinicians' },
];

export const SERVICES = [
  { icon: Bone, title: 'Orthopaedic physiotherapy', text: 'Back, neck, knee and shoulder pain, fractures and post-surgery rehabilitation.',
    detail: 'Joint mobilisation, soft-tissue release and graded strengthening after fractures, ligament repair and joint replacement.' },
  { icon: Dumbbell, title: 'Sports injury care', text: 'Return to play safely after sprains, tears and overuse injuries.',
    detail: 'Load management, taping, movement retraining and sport-specific drills for athletes of every level.' },
  { icon: Brain, title: 'Neuro rehabilitation', text: 'Recovery support after stroke, Parkinson’s and nerve injury.',
    detail: 'Task-based training for balance, gait and hand function, with caregiver coaching for home practice.' },
  { icon: HeartPulse, title: 'Cardio-pulmonary rehab', text: 'Breathing and endurance programmes after heart or lung illness.',
    detail: 'Monitored exercise, breathing techniques and energy-saving strategies for safer daily activity.' },
  { icon: Baby, title: 'Paediatric physiotherapy', text: 'Gentle, play-based therapy for developmental and movement delays.',
    detail: 'Early intervention for cerebral palsy, torticollis and delayed milestones, guided by parents.' },
  { icon: Accessibility, title: 'Geriatric care', text: 'Stay steady and independent with balance and strength training.',
    detail: 'Fall-prevention plans, arthritis management and home-safety advice for older adults.' },
];

export const APPROACHES = [
  { icon: Hand, title: 'Manual therapy', text: 'Hands-on techniques that restore joint and muscle movement.' },
  { icon: Zap, title: 'Electrotherapy', text: 'TENS, ultrasound and interferential current to calm pain.' },
  { icon: Waves, title: 'Dry needling & cupping', text: 'Release stubborn trigger points and speed up healing.' },
  { icon: Footprints, title: 'Gait & posture analysis', text: 'Find the movement habit that keeps causing the problem.' },
];

export const PHASES = [
  { title: 'Assess', text: 'A 45-minute assessment finds the cause, not just the symptom.' },
  { title: 'Relieve', text: 'Hands-on care and modalities bring pain down quickly.' },
  { title: 'Rebuild', text: 'Progressive exercises restore strength, balance and control.' },
  { title: 'Return', text: 'We prepare you for work, sport and daily life, then plan prevention.' },
];

export const EXPERTS = [
  { name: 'Dr. Meera Kulkarni', role: 'Founder, Orthopaedic & Spine Specialist', quals: 'MPT (Orthopaedics), BPT. 12 years of experience', initials: 'MK', tone: '#1B7F79' },
  { name: 'Dr. Rohan Deshmukh', role: 'Sports Physiotherapist', quals: 'MPT (Sports), certified in dry needling. 8 years', initials: 'RD', tone: '#C9822B' },
  { name: 'Dr. Ananya Joshi', role: 'Neuro & Paediatric Specialist', quals: 'MPT (Neurology), NDT certified. 9 years', initials: 'AJ', tone: '#3A5BA0' },
];

export const TESTIMONIALS = [
  { name: 'Suresh P.', context: 'Knee replacement recovery', text: 'I was walking with a stick in week three and without it by week eight. The plan was clear at every step.' },
  { name: 'Kavita M.', context: 'Chronic neck pain', text: 'Years of pain, solved by fixing my desk posture and a few exercises. Dr. Meera explained everything.' },
  { name: 'Arjun S.', context: 'Cricketer, hamstring tear', text: 'Back on the field in six weeks with a programme built around my sport. Zero re-injury since.' },
];

export const FACILITIES = [
  { icon: Stethoscope, title: 'Private treatment rooms', text: 'Quiet, clean rooms for one-to-one care.' },
  { icon: Activity, title: 'Modern equipment', text: 'Ultrasound, IFT, traction and shockwave therapy.' },
  { icon: Dumbbell, title: 'Rehab gym', text: 'Parallel bars, resistance training and balance zone.' },
  { icon: ShieldCheck, title: 'Hygiene first', text: 'Sanitised beds and equipment between every patient.' },
  { icon: ParkingCircle, title: 'Easy access', text: 'Lift, ramp and free parking for all patients.' },
  { icon: Clock, title: 'Flexible hours', text: 'Early morning and evening slots, plus Sundays.' },
];

export const WHY = [
  { icon: Award, title: 'Qualified specialists', text: 'Every clinician holds a master’s degree in their specialty.' },
  { icon: Users, title: 'One-to-one sessions', text: 'Your full session is with one therapist, never shared.' },
  { icon: Sparkles, title: 'Evidence-based plans', text: 'Treatments follow current clinical guidelines and are measured each week.' },
  { icon: HeartPulse, title: 'Care that continues at home', text: 'Simple video-guided exercises keep you progressing between visits.' },
];

export const SERVICE_OPTIONS = SERVICES.map((s) => s.title);
