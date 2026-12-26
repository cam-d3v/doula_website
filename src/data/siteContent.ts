/**
 * Centralized site copy and structured content.
 * Edit text here to update content consistently across all pages in Phase 2.
 */

export const SITE_INFO = {
  brandName: 'Nurture Doula',
  legalName: 'Nurture Doula Services',
  tagline:
    'Providing compassionate, non-judgmental support to families in the greater metropolitan area.',
  email: 'hello@nurturedoula.com',
  phone: '(555) 123-4567',
  location: 'Portland, OR',
  instagramUrl: '#',
} as const;

export const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
] as const;

export const HOME_CONTENT = {
  hero: {
    badge: 'POSTPARTUM CARE SPECIALIST',
    titlePrefix: 'Nurturing Support for Your',
    titleAccent: 'Fourth Trimester',
    subtitle:
      "Compassionate postpartum care designed to help you rest, recover, and bond with your new baby. You don't have to do it alone.",
    primaryCta: { label: 'View Services', to: '/services' },
    secondaryCta: { label: "Let's Chat", to: '/contact' },
    backgroundImageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAbsB4OEY-eGXrLq2hDMUqWc4U_muTUBE4W49AimJxgFdXWCAAzwz-jVon4JD1XKDs5pR47jJx9jaxQy1kmDvZ2DmA2c_22u_XDgNeNSzzWzWLpXrGwwmH_TfQyDLa-Pb0MAqViERrdp-xaNYGIEIYArr9woJsbQ0FIxImjCszXI0uAPi1D4Z2NMtngD0SYC1ErkrI0g6lDKV7Ve_awQna4KquFenIUGvph-TYX3O__bXD1iO4ifJ24IgnGFumvWDvphoRmaMpPyFs',
  },
  trustBadges: [
    { icon: 'verified', label: 'DONA International' },
    { icon: 'medical_services', label: 'CPR Certified' },
    { icon: 'school', label: 'Lactation Educator' },
  ],
  aboutPreview: {
    // Note: Home says "Tina" while About says "Sarah" — reconcile in Phase 2 copy review.
    heading: "Hi, I'm Tina",
    paragraphs: [
      'I am a certified postpartum doula dedicated to helping families transition into parenthood with confidence and calm.',
      "My approach is evidence-based, empathetic, and entirely non-judgmental. Whether you need sleep support, feeding guidance, or simply a chance to shower, I'm here to nurture the nurturer.",
    ],
    ctaLabel: 'Read My Story',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBxmMWk97OFtxNGw0bssT-2EMih9NHJjOzyAGYYoLFZFEb7hAGsiiBJuAIbx21S7shwDSZFEt8BMXbmeNRsEAimvtyJJ5W0Wjb80OVc_4TioD-Zwr9mJeL0x_avAHOeFrLtAfW3Dg0ujW6GzR5JELc6tlXIpDhNwLQxYdXaoxu5a8b6rABMHH0BV0g07xE5cLPMGRSzpg-XYhZPKMjM5xQBQsek5M9e_XfLJvaUzbU8BmELwAfUv2ASKvJ8pHYa-JrPs2yiU_ugAgc',
  },
  servicesOverview: {
    eyebrow: 'Our Services',
    heading: 'Holistic Postpartum Care',
    subtitle: 'Tailored support designed to meet the unique needs of your growing family.',
    items: [
      {
        icon: 'bedtime',
        iconWrapperClass: 'bg-blue-100 dark:bg-blue-900/30 text-primary',
        title: 'Overnight Support',
        description:
          'Get the deep, restorative rest you need while your baby is in safe, experienced hands through the night.',
      },
      {
        icon: 'sunny',
        iconWrapperClass: 'bg-orange-100 dark:bg-orange-900/20 text-orange-500',
        title: 'Daytime Guidance',
        description:
          'Confidence-building hands-on support for breastfeeding, soothing techniques, and newborn care during the day.',
      },
      {
        icon: 'video_camera_front',
        iconWrapperClass: 'bg-teal-100 dark:bg-teal-900/20 text-teal-600',
        title: 'Virtual Consulting',
        description:
          'Expert advice and emotional support available wherever you are, perfect for quick questions and reassurance.',
      },
    ],
  },
  testimonials: {
    heading: 'Love Notes from Families',
    subtitle: 'Hearing from past clients is the best way to understand the impact of doula support.',
    items: [
      {
        quote:
          '"Hiring Tina was the best decision we made for our postpartum recovery. She anticipated our needs before we even knew them ourselves."',
        author: 'Sarah Jenkins',
        role: 'First-time Mom',
        avatarUrl:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuA5xlvIlXaqfHVkLE_YpMlDiSYMXYSdinE_5BZ7DxTP8_YY7xp4tnQVRqiCvS7oJVlqh1H0H7ODm53gW-Z5WiHOMlA3xd0Xedl31p9j-Dix7Gjgh4fXyA6xv1ZL5eBbfuWGzlRWh82sArx1IcOhBi-kaar5gbgqK9c8l5RbW-VdQ-vh6FtlCk9Rqfn1eCYx8RYbCCUV2CzwlA94tTbzbiNZ_DYIdzlinYZxGU2kFD-kxxjEwMrmPXyd4hDjNCN8oBPWwYH2zMj0UCE',
      },
      {
        quote:
          '"Her gentle presence and vast knowledge about breastfeeding saved our journey. We felt so cared for and supported."',
        author: 'Mark Thompson',
        role: 'Father of two',
        avatarUrl:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuBhZCodijM5tjWOsA_XI8iW8BGsJkLCFn6gufO7DLJPuFx9WbhAkLeL65nBWs-UW2AIkP8YLN9wJKtKSjGuowwrc2v33M8zj5GQKnQ7hZHYZV9hQqNqSgmSHLoOvbdilAgnYsRuSt-V5LI9H3hNXs_4MOHM3_VY9BNFY0CLSSVl0kQvqbYfus4HH3vhtoUtzxpj-pCe_vrG13ynaWkSO8fqQDXYq3y9j4BFKNSFLBv2KDV-0f_lLcTyt7P1UEEW7kBdfzcPMEO9D-c',
      },
      {
        quote:
          '"The overnight support was a game changer. We finally got sleep and felt human again. Highly recommend!"',
        author: 'Emily Chen',
        role: 'Mother of twins',
        avatarUrl:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuCLB89_ejOFvJGtZ6zhzsfCpYSxqoFvmYIFgX9Mik1a5_opvSukkNoDX7ybbPiK0Jq-DSTCJqr5Dcp_LXvug8XuAYIoNLoZeqhh8pAELN7eMDEU9dYxmNn_iRwSQiVU0ZoxU0pH300sAiPdLECvzeNqUsd_SxZMhrRkQNPA_qmjCZ2MjvEzUt23HLyrHchX4-En4Vzv_XsTC1j9-ktf4LovyY_uCppi-zlcMHYKSk6z6r275LndTTmLpgKBxXoKOfo71Y3lfiQ57w0',
      },
    ],
  },
  finalCta: {
    heading: 'Ready to find your village?',
    subtitle:
      "Book a free 15-minute consultation to discuss your needs and see if we're the right fit for your family.",
    buttonLabel: 'Schedule Consultation',
  },
} as const;

export const ABOUT_CONTENT = {
  eyebrow: 'Hello & Welcome',
  heading: 'Nurturing your transition into parenthood.',
  portraitAlt: 'Sarah - Postpartum Doula',
  portraitUrl:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBMJWLBDXp-2t3II1NPYDgwjrYLlG0Z1sLD94SWUtgh8coiaSbteML7TqPpeebQRked_V-6UTlamzawc8xv4G9sVO-atKgEjSaZaOCy16Haxpgvzm1PEjCzsoTurYzHJvuKl3NYzFnKkr29vNg4jTJWJbf9kxUS7FmSsQzzp2anztkf3V9RmtqVRYHynf12idIqYfDYidMv0msHcVXGv_lTXPzv-IoR3SHSs2bWKlk0UXYg4gaelVRyrM7q7ajVgBDRgEQ80UwWJbk',
  bioParagraphs: [
    "I'm Sarah, a certified postpartum doula dedicated to providing compassionate, non-judgmental support to growing families in the Portland area.",
    'My journey began over a decade ago when I realized that while there is so much emphasis on birth, the tender weeks that follow are often overlooked. My goal is to help you rest, recover, and bond with your baby during the precious fourth trimester, ensuring you feel confident and cared for.',
  ],
  philosophy: {
    quote:
      '"I believe that when parents feel supported and cared for, they are better able to care for their babies."',
    paragraphs: [
      'My philosophy is rooted in the belief that the postpartum period is a sacred time of healing and discovery. In our modern world, the "village" is often missing. I strive to be that village for you—bringing calm presence, evidence-based knowledge, and practical help right to your doorstep.',
      'There is no one "right" way to parent. I am here to support your unique goals, whether that means exclusive breastfeeding, bottle feeding, sleep shaping, or simply finding time to shower. I hold space for you to navigate this transformation with grace.',
    ],
  },
  certificationsHeading: 'Education & Certifications',
  certificationsSubtitle: 'Continuous learning to provide the safest, most up-to-date care.',
  certifications: [
    {
      icon: 'school',
      title: 'Certified Postpartum Doula',
      sub: 'DONA International',
      desc: 'Completed comprehensive training on newborn care, breastfeeding support, maternal recovery, and family adjustment.',
    },
    {
      icon: 'local_hospital',
      title: 'Certified Lactation Counselor',
      sub: 'ALPP',
      desc: 'Trained to assess latch, address common breastfeeding challenges, and support your feeding goals with evidence-based practices.',
    },
    {
      icon: 'medical_services',
      title: 'CPR & First Aid',
      sub: 'Red Cross',
      desc: 'Current certification in Adult and Pediatric CPR/AED and First Aid, ensuring safety and peace of mind for your family.',
    },
  ],
} as const;

export const SERVICES_CONTENT = {
  hero: {
    heading: 'Support Packages & Pricing',
    subtitle:
      "Investing in your recovery and transition to parenthood is invaluable. Find the support package that fits your family's unique needs during the fourth trimester.",
    backgroundImageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAszREzD166fC4YKZm0Xg4eVtuuiEVdgRnuOPSIsl0xJKhYjjlM5SIWFj9krnjOCPBxYCLRbtAP1lOHLK09pxyP3w3S8eKm1yywuBg-2sBBqevl6il1vPQQ1TXBtmfW0g3ypePfOvyez1X3s8o5u_T8ZWMk0ZH46ZN-DoKbROzrZ-BDO_jNNwe-bSRc2AcHtazdSKBeAPVNQANTNxDT4QbSYUlGKOtKF8adMksPzm6t2ylaDCv6eVeSw8dgNc7iyEmQp6yqMGe1aIQ',
  },
  packagesEyebrow: 'Transparent Pricing',
  packagesHeading: 'Choose Your Support Level',
  packages: [
    {
      name: 'Daytime Support',
      badge: 'Most Popular',
      badgeClass: 'bg-primary text-white',
      price: '$45',
      unit: '/ hour',
      note: '4 hour minimum per visit',
      featured: false,
      ctaLabel: 'Request Daytime',
      features: [
        'Breastfeeding & bottle feeding support',
        'Nutritious meal preparation',
        'Newborn care education',
        'Light housekeeping & laundry',
        'Sibling transition support',
      ],
    },
    {
      name: 'Overnight Support',
      badge: 'Limited',
      badgeClass: 'bg-slate-800 text-white',
      price: '$55',
      unit: '/ hour',
      note: '8 hour minimum per visit',
      featured: true,
      ctaLabel: 'Request Overnight',
      features: [
        'Night feeding assistance',
        'Sleep conditioning tips',
        'Maximum rest for parents',
        'Quiet laundry & kitchen tidying',
        'Emotional check-ins',
      ],
    },
    {
      name: 'Virtual Consults',
      badge: null,
      badgeClass: '',
      price: '$150',
      unit: 'per session',
      note: 'Flat fee, 90 minute call',
      featured: false,
      ctaLabel: 'Request Virtual',
      features: [
        'Video call sessions',
        'Unlimited text support for 1 week',
        'Resource planning & referrals',
        'Prenatal planning',
      ],
    },
  ],
  whyChoose: {
    heading: 'Why Choose Postpartum Support?',
    subtitle:
      'The early days of parenthood are a transformative time. Having professional, compassionate support can make all the difference in your recovery and confidence.',
    features: [
      {
        icon: 'menu_book',
        title: 'Evidence-Based Care',
        desc: 'Up-to-date information on newborn care, feeding, and recovery practices.',
      },
      {
        icon: 'volunteer_activism',
        title: 'Non-Judgmental Support',
        desc: 'Support that respects your unique parenting choices, values, and intuition.',
      },
      {
        icon: 'spa',
        title: 'Holistic Recovery',
        desc: 'Focusing on physical, emotional, and mental healing after birth.',
      },
    ],
  },
  faqs: [
    {
      q: 'Do you take insurance?',
      a: 'While I do not bill insurance directly, I can provide you with a detailed superbill that you can submit to your insurance provider for potential reimbursement. Many FSA and HSA accounts can also be used for doula services.',
    },
    {
      q: 'When should I book your services?',
      a: "It's best to reach out during your second or third trimester to ensure availability around your due date. However, I often have last-minute openings, so don't hesitate to contact me even if your baby has already arrived.",
    },
    {
      q: 'What safety precautions do you take?',
      a: 'I am fully vaccinated (including Tdap, Flu, and COVID-19) and certified in infant CPR. I adhere to strict hygiene protocols, including mask-wearing upon request and frequent hand washing.',
    },
    {
      q: 'Can you help with twins or multiples?',
      a: 'Absolutely! I have specialized experience supporting families with multiples. We can discuss specific strategies for feeding and sleep routines for twins during our consultation.',
    },
  ],
} as const;

export const BOOKING_CONTENT = {
  heading: 'Check Availability & Request Care',
  subtitle:
    'Select a preferred date and time to schedule your consultation and plan your support journey.',
  timeSlots: ['9:00 AM', '10:30 AM', '11:30 AM', '1:30 PM', '3:00 PM', '4:30 PM'],
  supportNeeds: [
    'Breastfeeding / Chestfeeding',
    'Newborn Sleep Patterns',
    'Meal Preparation',
    'Sibling Transition Support',
    'Overnight Care',
    'Emotional Recovery',
  ],
} as const;

export const CONTACT_CONTENT = {
  headingPrefix: 'Let’s',
  headingAccent: 'work together',
  subtitle:
    'Interested in working together? Fill out some info and we will be in touch shortly!',
  imageUrl:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDwpjvHigfaVK4taU2brm-L1Jtp3ycAVMeI6Fx5BKCpyRue5JRJDlJpVu_iISuXRa_o5W2n22B1bwvWNm2o_cuoWveMUfKqM8u4HgPd5oVffkZNzUZkQGL159EydCcQvykUpL4Td06kY0V24XKNSYLnst6_VZ-LJG3KMGYMjGyR4HUQ1y09z5_2jhvAn5ldiexomrRoo6l6WNhDbQwYO77ePENmY8zEZzJf_vvKmfH_jj7J8HPmlbuk6s_z15Qr36vq1mgA9oPwXko',
  serviceOptions: ['Postpartum Doula Services', 'Sibling Doula', 'Prenatal Nesting'],
} as const;
