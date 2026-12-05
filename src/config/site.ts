export interface DoctorProfile {
  id: string;
  name: string;
  credentials: string;
  specialty: string;
  experience: string;
  location: string;
  focus: string;
  isChief?: boolean;
}

export interface TreatmentProgram {
  id: string;
  title: string;
  eyebrow: string;
  shortDesc: string;
  summary: string;
  conditions: string[];
  image: string;
  accentBg: string;
}

export interface CareTier {
  id: 'care' | 'cure' | 'nest';
  badge: string;
  eyebrow: string;
  title: string;
  description: string;
  highlights: string[];
  image: string;
}

export interface TherapyItem {
  name: string;
  sanskritTag: string;
  description: string;
  benefit: string;
}

export interface ClinicLocation {
  city: string;
  region: string;
  address: string;
  phone: string;
  status: 'Active Hub' | 'Active Clinic' | 'Expanding Soon';
}

export interface TestimonialItem {
  city: string;
  quote: string;
  name: string;
  meta: string;
  condition: string;
}

export interface InsightPost {
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  image: string;
}

export const SITE_CONFIG = {
  brandName: 'Aceveda',
  fullBrandName: "Dr. Shreevarma's Aceveda",
  parentEntity: 'EBG Group',
  tagline: 'Beyond Treatment. Towards Wellness.',
  logoSrc: '/assets/aceveda-logo-transparent.png',

  /**
   * SHOP REDIRECT CONFIGURATION
   * Replace SHOP_URL with your live Aceveda Shop website URL when ready
   * (e.g., "https://shop.aceveda.com"). While empty, shop links open a
   * clean launch-notification modal instead of breaking navigation.
   */
  shopUrl: '',
  shopLabel: 'Shop Formulations',

  contact: {
    helplinePrimary: '+91 99942 11666',
    helplineSecondary: '+91 99942 44111',
    whatsappNumber: '919994211666',
    email: 'info@aceveda.co',
    investorEmail: 'info@aceveda.co',
    hours: 'Mon – Sat, 10:00 AM – 7:00 PM IST',
    corporateAddress:
      'Knowledge City, 12th Floor, Dallas Center, Hitech City Main Rd, Silpa Gram Craft Village, Madhapur, Rai Durg, Hyderabad, Telangana 500032',
  },

  heroStats: {
    customersLabel: 'Trusted by 6,00,000+ patients across India',
    heritageYears: '25+ Yrs',
    heritageSince: 'Since 1999',
  },

  investorMetrics: [
    { value: '25+ Yrs', label: 'Clinical Heritage', sub: 'Founded in 1999 via Shree Varma Gurukulam' },
    { value: '6L+', label: 'Patients Treated', sub: '2,880+ medical camps across 38 districts' },
    { value: '15+', label: 'Active Centers', sub: 'Chennai, Coimbatore, Bengaluru & Tamil Nadu' },
    { value: '100+', label: 'Ayush Physicians', sub: 'BAMS, BSMS, MD & Yoga specialists' },
  ],

  exclusiveTreatments: [
    {
      id: 'joint-spine',
      title: 'Ortho & Joint',
      eyebrow: 'Musculoskeletal',
      shortDesc: 'Restore pain-free movement with targeted Basti and herbal joint care.',
      summary:
        'Root-cause Ayurvedic protocols for osteoarthritis, rheumatoid arthritis, sciatica, and chronic spinal stiffness.',
      conditions: ['Osteoarthritis', 'Sciatica & Disc Care', 'Rheumatoid Arthritis'],
      image: '/assets/treatment-ortho.jpg',
      accentBg: 'from-[#fdf8f5] to-[#f9eaea]',
    },
    {
      id: 'metabolic',
      title: 'Metabolic & Fit',
      eyebrow: 'Lifestyle Reversal',
      shortDesc: 'Balance diabetes, weight, and thyroid naturally through Prakriti care.',
      summary:
        'Integrated Prakriti assessment, herbal glycemic modulation, and targeted diet regimens for sustainable balance.',
      conditions: ['Type 2 Diabetes', 'Thyroid Balance', 'Obesity & Lipid Care'],
      image: '/assets/treatment-metabolic.jpg',
      accentBg: 'from-[#faf3e8] to-[#fdf8f5]',
    },
    {
      id: 'stree-care',
      title: 'Stree Care',
      eyebrow: "Women's Wellness",
      shortDesc: 'Nourish hormonal harmony, PCOS balance, and natural fertility.',
      summary:
        'Hormone-harmonizing classical formulations and Uttara/Panchakarma protocols for PCOS and reproductive vitality.',
      conditions: ['PCOS & Cycle Health', 'Infertility Care', 'Postpartum Recovery'],
      image: '/assets/treatment-stree.jpg',
      accentBg: 'from-[#fbf0ec] to-[#faf3e4]',
    },
    {
      id: 'skin-derma',
      title: 'Skin & Hair',
      eyebrow: 'Dermal Detox',
      shortDesc: 'Uncover lasting radiance with gentle, non-steroidal botanical care.',
      summary:
        'Rakta-shodhana blood purification and non-steroidal topical botanicals for psoriasis, eczema, and chronic allergies.',
      conditions: ['Psoriasis', 'Eczema & Urticaria', 'Hair & Scalp Health'],
      image: '/assets/treatment-skin.jpg',
      accentBg: 'from-[#fdf8f5] to-[#f7e7e4]',
    },
    {
      id: 'digestive-gut',
      title: 'Gut & Detox',
      eyebrow: 'Agni Restoration',
      shortDesc: 'Reignite digestive vitality and relieve chronic acidity or IBS.',
      summary:
        'Specialized clinical management for IBS, hyperacidity, liver health, and chronic anorectal conditions.',
      conditions: ['Piles, Fissure & Fistula', 'IBS & Acidity', 'Fatty Liver Care'],
      image: '/assets/treatment-gut.jpg',
      accentBg: 'from-[#faf3e8] to-[#f9eaea]',
    },
    {
      id: 'neuro-respiratory',
      title: 'Neuro & Calm',
      eyebrow: 'Mind & Immunity',
      shortDesc: 'Quiet stress, migraines, and sleep disorders via classical Shirodhara.',
      summary:
        'Shirodhara, Nasya, and Rasayana immunity programs for sinusitis, asthma, migraines, stress, and vascular wellness.',
      conditions: ['Sinusitis & Asthma', 'Varicose Veins', 'Stress & Sleep'],
      image: '/assets/treatment-neuro.jpg',
      accentBg: 'from-[#fbf0ec] to-[#fdf8f5]',
    },
  ] as TreatmentProgram[],

  careTiers: [
    {
      id: 'care',
      badge: 'Consultation & Digital',
      eyebrow: 'Aceveda Care™',
      title: 'Modern Ayush Consultations',
      description:
        'Seamless online video consultations and neighborhood Ayush family clinics connecting patients with senior BAMS & BSMS physicians.',
      highlights: ['Specialist Video Consult', 'Digital Prakriti & Rx Console', 'Doorstep GMP Herbal Delivery'],
      image: '/assets/aceveda-care-room.jpg',
    },
    {
      id: 'cure',
      badge: 'Therapy Clinics',
      eyebrow: 'Aceveda Cure™',
      title: 'Standardized Panchakarma Suites',
      description:
        'Clinical-grade, hygienic therapy hubs offering 27+ classical procedures led by trained Vaidyas and certified Panchakarma therapists.',
      highlights: ['Abhyangam, Shirodhara & Pizhichil', 'Hospital-Grade Hygiene SOPs', 'Personalized Detox Plans'],
      image: '/assets/aceveda-cure-room.jpg',
    },
    {
      id: 'nest',
      badge: 'Integrated Hospitals',
      eyebrow: 'Aceveda Nest™',
      title: 'Holistic Healing Sanctuaries',
      description:
        'Flagship multi-specialty Ayush wellness centers & residential care designed for chronic condition reversal and scalable regional growth.',
      highlights: ['19+ Chronic Care Specialties', 'In-House GMP Pharmacy', 'Turnkey Franchise Architecture'],
      image: '/assets/nest-sanctuary.jpg',
    },
  ] as CareTier[],

  chiefDoctor: {
    id: 'dr-shreevarma',
    name: 'Acharya Dr. Shreevarma',
    credentials: 'BAMS, MSc • Founder & Chief Physician',
    specialty: 'Integrated Ayurveda & Chronic Disease Reversal',
    experience: '25+ Years Clinical Mastery',
    location: 'Chennai Corporate & Wellness Hub',
    focus:
      'Born into a lineage of traditional South Indian healers, Dr. Shreevarma co-founded Shree Varma Gurukulam in 1999 and built Aceveda to bridge classical Ashtanga Ayurveda & Siddha wisdom with modern clinical diagnostics and scalable healthcare delivery.',
    isChief: true,
  } as DoctorProfile,

  doctors: [
    {
      id: 'dr-gowthaman',
      name: 'Dr. Gowthaman',
      credentials: 'BAMS',
      specialty: 'Senior Ayurveda Physician',
      experience: '24+ Years',
      location: 'Chennai',
      focus: 'Musculoskeletal disorders, chronic metabolic balance & Panchakarma protocols.',
    },
    {
      id: 'dr-jayaroopa',
      name: 'Dr. Jayaroopa',
      credentials: 'BSMS, MD',
      specialty: 'Senior Siddha Physician',
      experience: '12+ Years',
      location: 'Chennai',
      focus: "Women's endocrine care, skin immunity & classical Siddha formulations.",
    },
    {
      id: 'dr-saraswathi',
      name: 'Dr. Saraswathi',
      credentials: 'BSMS, MA Yoga',
      specialty: 'Siddha & Yoga Specialist',
      experience: '18+ Years',
      location: 'Salem',
      focus: 'Mind-body rehabilitation, respiratory wellness & therapeutic yoga regimens.',
    },
    {
      id: 'dr-jebashin',
      name: 'Dr. Jebashin J',
      credentials: 'BAMS',
      specialty: 'Senior Ayurveda Physician',
      experience: '15+ Years',
      location: 'Nagercoil',
      focus: 'Digestive restoration, arthritis management & personalized lifestyle therapy.',
    },
    {
      id: 'dr-hemala',
      name: 'Dr. Hemala',
      credentials: 'BAMS',
      specialty: 'Ayurveda Physician',
      experience: '10+ Years',
      location: 'Thiruvallur',
      focus: 'Preventive family care, community outreach diagnostics & chronic care.',
    },
    {
      id: 'dr-guna',
      name: 'Dr. Guna Apsala T',
      credentials: 'BAMS',
      specialty: 'Ayurveda Physician',
      experience: '3+ Years',
      location: 'Bengaluru (Ulsoor)',
      focus: 'Urban stress recovery, sleep hygiene, hair & skin rejuvenation.',
    },
  ] as DoctorProfile[],

  therapies: [
    {
      name: 'Abhyangam',
      sanskritTag: 'Dosha Harmonizing',
      description: 'Synchronized full-body warm medicated oil therapy improving circulation and joint lubrication.',
      benefit: 'Relieves fatigue, stiffness & Vata imbalance',
    },
    {
      name: 'Shirodhara',
      sanskritTag: 'Neuro-Calm',
      description: 'Continuous rhythmic pouring of warm herbal oil onto the third-eye region.',
      benefit: 'Reduces stress, migraine & insomnia',
    },
    {
      name: 'Pizhichil',
      sanskritTag: 'Royal Rejuvenation',
      description: 'Warm medicated oil bath combined with gentle therapeutic strokes for deep cellular renewal.',
      benefit: 'Supports neuro-muscular & spine recovery',
    },
    {
      name: 'Navarakizhi',
      sanskritTag: 'Tissue Nourishment',
      description: 'Bolus massage using medicinal Shashtika rice cooked in herbal decoctions and milk.',
      benefit: 'Strengthens muscles, nerves & immunity',
    },
    {
      name: 'Podikizhi & Elakizhi',
      sanskritTag: 'Pain & Swelling',
      description: 'Warm herbal powder and fresh medicinal leaf poultices applied to inflamed joints.',
      benefit: 'Targets arthritis, sciatica & sports pain',
    },
    {
      name: 'Janu & Kati Basti',
      sanskritTag: 'Localized Relief',
      description: 'Pooling warm medicated oils over the knee or lumbar spine inside a herbal dough dam.',
      benefit: 'Restores cartilage hydration & mobility',
    },
  ] as TherapyItem[],

  locations: [
    {
      city: 'Chennai — Manapakkam HQ',
      region: 'Tamil Nadu',
      address: 'No. 3/195, PRV Building, Mount Poonamallee High Rd (Opp. MIOT), Chennai – 600125',
      phone: '+91 99942 11666',
      status: 'Active Hub',
    },
    {
      city: 'Chennai — Kodambakkam & Ambattur',
      region: 'Tamil Nadu',
      address: 'VOC Nagar (Kodambakkam) • Secretariat Colony (Ambattur) • Velachery Centers',
      phone: '+91 73958 01410',
      status: 'Active Clinic',
    },
    {
      city: 'Coimbatore — Peelamedu',
      region: 'Tamil Nadu',
      address: 'No. 45, Rajalakshmi Nagar, Hope College Stop, Coimbatore – 641004',
      phone: '+91 99942 11666',
      status: 'Active Clinic',
    },
    {
      city: 'Bengaluru — Ulsoor',
      region: 'Karnataka',
      address: 'Integrated Ayush Consultation & Therapy Center, Ulsoor, Bengaluru',
      phone: '+91 99942 44111',
      status: 'Active Clinic',
    },
    {
      city: 'Salem, Madurai & Trichy',
      region: 'South India Network',
      address: 'Regional Wellness Centers + Pondicherry, Hosur, Thanjavur & Nagercoil',
      phone: '+91 99942 11666',
      status: 'Active Clinic',
    },
    {
      city: 'Hyderabad, Pune & Mumbai',
      region: 'Franchise & Investor Rollout',
      address: 'Flagship Care™ & Cure™ partner clinics open for strategic franchise investors',
      phone: '+91 99942 44111',
      status: 'Expanding Soon',
    },
  ] as ClinicLocation[],

  testimonials: [
    {
      city: 'Chennai',
      quote:
        'After five years of chronic knee stiffness and being advised surgery, Dr. Shreevarma’s Janu Basti and herbal protocol restored my daily mobility within 10 weeks.',
      name: 'Raghavan Sundaram',
      meta: '56 yrs • Ortho Care',
      condition: 'Joint Mobility',
    },
    {
      city: 'Coimbatore',
      quote:
        'The hygiene and clinical discipline at Aceveda feel like a modern specialty center, while the doctors still take time to evaluate pulse, diet, and root cause.',
      name: 'Meenakshi Iyer',
      meta: '34 yrs • Stree Care',
      condition: 'Hormonal Balance',
    },
    {
      city: 'Bengaluru',
      quote:
        'Booked an online video consultation from Bengaluru, got my digital prescription immediately, and the Shirodhara sessions completely transformed my sleep and focus.',
      name: 'Karthik Narayanan',
      meta: '41 yrs • Executive Wellness',
      condition: 'Stress & Sleep',
    },
    {
      city: 'Madurai',
      quote:
        'My long-standing psoriasis flare-ups had resisted multiple creams for years. Aceveda’s Rakta-shodhana detox and botanical oils cleared my skin gently and naturally.',
      name: 'Sangeetha Balasubramanian',
      meta: '29 yrs • Skin & Hair',
      condition: 'Dermal Detox',
    },
    {
      city: 'Salem',
      quote:
        'From chronic acidity and fatigue to waking up energized every morning—their personalized Prakriti meal plan and herbal rasayanam changed my daily routine.',
      name: 'Vijayakumar R.',
      meta: '48 yrs • Gut & Detox',
      condition: 'Digestive Vitality',
    },
    {
      city: 'Pondicherry',
      quote:
        'Consistent Ayurvedic follow-ups and natural glycemic support helped bring my HbA1c back into a healthy range without harsh side effects.',
      name: 'Anitha Krishnan',
      meta: '52 yrs • Metabolic & Fit',
      condition: 'Metabolic Balance',
    },
    {
      city: 'Trichy',
      quote:
        'Seasonal sinusitis and breathing congestion used to disrupt my work every month. Nasya therapy and immunity formulations gave me lasting relief.',
      name: 'Praveen Rajendran',
      meta: '37 yrs • Neuro & Calm',
      condition: 'Sinus & Immunity',
    },
  ] as TestimonialItem[],

  investorPillars: [
    {
      metric: '15–18 Mo',
      title: 'Target Clinic Payback',
      detail: 'Asset-light Care™ consultation hubs and Cure™ therapy suites engineered for high room utilization.',
    },
    {
      metric: '108+ SKUs',
      title: 'In-House GMP Pharmacy Margin',
      detail: 'Vertically integrated classical formulations driving recurring high-retention patient revenue.',
    },
    {
      metric: 'ERP + Telemed',
      title: 'Aceveda Tech Backbone',
      detail: 'Proprietary clinic ERP, digital prescriptions, and unified tele-consultation funnel out of the box.',
    },
    {
      metric: '25+ Yrs',
      title: 'Proven Brand & Awards',
      detail: 'Backed by India Today Southern Achievers Award (2024) & Times of India Trendsetters recognition.',
    },
  ],

  insights: [
    {
      title: 'Why Standardized Modern Ayurveda Clinics Are India’s Next High-Trust Healthcare Frontier',
      category: 'Investor Perspective',
      date: 'Clinical Growth Brief',
      readTime: '4 min read',
      excerpt:
        'How combining classical BAMS/BSMS diagnostics with standardized hygiene SOPs and digital ERP unlocks scalable multi-city clinics.',
      image: '/assets/insight-franchise.jpg',
    },
    {
      title: 'Understanding Your Prakriti: Root-Cause Diagnosis Beyond Symptomatic Relief',
      category: 'Clinical Ayurveda',
      date: 'Physician Notes',
      readTime: '5 min read',
      excerpt:
        'Why two patients with identical lab markers require distinct Vata, Pitta, and Kapha dietary and herbal protocols.',
      image: '/assets/insight-prakriti.jpg',
    },
    {
      title: 'Inside Aceveda’s 27+ Panchakarma Therapies: Precision Detox for Chronic Recovery',
      category: 'Therapeutic Protocol',
      date: 'Wellness Guide',
      readTime: '4 min read',
      excerpt:
        'From Abhyangam and Shirodhara to Janu Basti—how structured cellular detoxification supports joint, skin, and gut health.',
      image: '/assets/insight-panchakarma.jpg',
    },
  ] as InsightPost[],
};
