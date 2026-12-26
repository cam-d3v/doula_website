export interface FaqItem {
  question: string;
  paragraphs: string[];
  bullets?: string[];
  closingParagraph?: string;
}

export interface FaqSection {
  id: string;
  stageNumber?: number;
  title: string;
  subtitle?: string;
  tagline?: string;
  intro?: string;
  icon: string;
  items: FaqItem[];
}

export const FAQ_INTRO = {
  heading: 'The Five Stages of a Flower & Frequently Asked Questions',
  lead: 'Every mother deserves the space, support, and nourishment to bloom.',
  paragraphs: [
    "At New Bloom Doula Collective, we understand that motherhood doesn't happen all at once. It's a journey filled with new beginnings, unexpected challenges, beautiful discoveries, and growth. Wherever you are in your journey, we're here to help nurture you along the way.",
    "Whether you're preparing for your baby's arrival, navigating those tender first weeks at home, or finding your rhythm as a family, we hope these answers bring you a little comfort and clarity.",
    'Like a flower, every mother grows in her own time. These five stages are a gentle reflection of that journey, not milestones you need to reach in a particular order. There is no timeline for blooming.',
  ],
} as const;

export const FAQ_SECTIONS: FaqSection[] = [
  {
    id: 'seed',
    stageNumber: 1,
    title: 'The Seed',
    subtitle: 'Preparing for Parenthood',
    tagline: 'Every beautiful beginning starts somewhere.',
    intro:
      "The seed represents the hopes, questions, and preparations that come before welcoming your baby. It's a time to make space for what's ahead, build your support system, and remember that you deserve to be cared for, too.",
    icon: 'eco',
    items: [
      {
        question: 'What exactly is a postpartum doula?',
        paragraphs: [
          'A postpartum doula provides nonmedical emotional, physical, and practical support as your family adjusts to life with a new baby. Think of us as an extra set of hands, a listening ear, and a reassuring presence during a season of change.',
          'Our goal is to help you feel cared for just as much as your little one.',
        ],
      },
      {
        question: 'When should I book a postpartum doula?',
        paragraphs: [
          "There's no perfect time! Many families reach out during pregnancy to plan ahead, while others realize they could use a little extra support after their baby arrives.",
          "Reaching out during your second or third trimester gives us time to get acquainted and discuss your needs. But if you're already home with your baby, it's never too late to ask about availability.",
        ],
      },
      {
        question: "What if I don't know what kind of support I need yet?",
        paragraphs: [
          "That's completely okay. You don't need to have everything figured out before reaching out.",
          "During our initial conversation, we'll talk through your hopes, questions, and concerns and explore what kind of care might feel most helpful for your family.",
        ],
      },
      {
        question: 'What happens during our first consultation?',
        paragraphs: [
          "Our first conversation is an opportunity to get to know each other. We'll discuss your family's needs, answer your questions, and explore available support options together.",
          "There's no pressure to have all the answers. This is simply a chance to see whether New Bloom feels like the right fit for you.",
        ],
      },
      {
        question: 'How do I get started?',
        paragraphs: [
          "Simply reach out through our website's contact form. We'll take the time to get to know you, discuss your needs, and walk you through the next steps.",
          'We look forward to hearing your story.',
        ],
      },
    ],
  },
  {
    id: 'sprout',
    stageNumber: 2,
    title: 'The Sprout',
    subtitle: 'Finding Your Footing',
    tagline: "You don't have to know everything. You just have to begin.",
    intro:
      'The sprout represents those tender first days and weeks of getting to know your baby. There may be beautiful moments, tiring moments, and plenty of questions. You deserve patience, reassurance, and a helping hand as you find your footing.',
    icon: 'grass',
    items: [
      {
        question: 'What services do you provide?',
        paragraphs: [
          'Every family is different, so postpartum support is centered around what matters most to you. Depending on your care plan, support may include:',
        ],
        bullets: [
          'Newborn care and education.',
          'Emotional support and encouragement.',
          'General feeding education and practical feeding support.',
          'Help with newborn soothing and routines.',
          'Light baby-related household tasks.',
          'Simple meal preparation and hydration reminders.',
          'Opportunities for rest and time to yourself.',
          'Daytime or overnight support, depending on availability.',
        ],
        closingParagraph: "Together, we'll explore what will help make this season feel a little lighter.",
      },
      {
        question: "What if I'm nervous about caring for my newborn?",
        paragraphs: [
          "It's perfectly natural to have questions when caring for your little one. You don't need to know everything from the beginning.",
          "We can offer gentle guidance with everyday newborn care, including diaper changes, soothing, and recognizing your baby's cues. We'll meet you where you are and help you build confidence at your own pace.",
        ],
      },
      {
        question: 'Do you only support first-time parents?',
        paragraphs: [
          'Not at all! Whether this is your first baby or your fifth, every postpartum experience is different.',
          "You may already feel comfortable with newborn care but need extra help with recovery, rest, or balancing life with older children. You deserve support no matter how many times you've traveled this road.",
        ],
      },
      {
        question: 'Can my partner or other caregivers be involved?',
        paragraphs: [
          'Absolutely! Postpartum care is about supporting the whole family. Partners and other caregivers are welcome to participate, ask questions, and learn alongside you.',
          'We want everyone in your home to feel encouraged and included as your family finds its new rhythm.',
        ],
      },
      {
        question: 'Do you help with household chores?',
        paragraphs: [
          'We can assist with light household tasks that support your recovery and your baby, such as washing bottles and pump parts, folding baby laundry, tidying the nursery, and preparing simple meals, as agreed in your care plan.',
          "We're not here to judge the dishes in your sink or the laundry waiting to be folded. We're here to make your days a little easier.",
        ],
      },
    ],
  },
  {
    id: 'bud',
    stageNumber: 3,
    title: 'The Bud',
    subtitle: 'Nurturing & Growing',
    tagline: 'Give yourself grace as you find your rhythm.',
    intro:
      'The bud represents a season of healing, adjustment, and being nurtured. Your recovery matters. Your feelings matter. While so much attention is naturally given to your baby, we want to make sure you feel seen and cared for, too.',
    icon: 'spa',
    items: [
      {
        question: 'Can you support me after a C-section?',
        paragraphs: [
          'Of course. Having a little extra help while you recover can make a meaningful difference.',
          "We can assist with practical, nonmedical support, including newborn care, light household tasks, simple meal preparation, and making space for rest while you follow your healthcare provider's recovery recommendations.",
        ],
      },
      {
        question: 'Can you help with breastfeeding, pumping, or bottle-feeding?',
        paragraphs: [
          'Absolutely. Feeding your baby is a deeply personal journey, and our role is to support you without judgment.',
          'We can offer general feeding education, encouragement, and practical help with breastfeeding, pumping, or bottle-feeding routines. If specialized lactation care is needed, we can encourage you to connect with a qualified lactation professional.',
          'Whatever your feeding journey looks like, you deserve to feel supported.',
        ],
      },
      {
        question: 'Do you offer overnight care?',
        paragraphs: [
          'Overnight support may be available for families who would appreciate an extra set of hands during the nighttime hours.',
          "Depending on your family's preferences and care plan, overnight support may include newborn care, diaper changes, soothing, and assistance with feeding routines. We'll discuss your needs and expectations before care begins so you can feel comfortable and supported.",
        ],
      },
      {
        question: "What if I'm feeling overwhelmed or emotional?",
        paragraphs: [
          "You don't have to pretend that everything is perfect. Motherhood can bring a wide range of emotions, and it's okay to have difficult days.",
          "We're here to listen with compassion, offer encouragement, and help you feel less alone. We can also point you toward additional professional support when that's what you need.",
        ],
      },
      {
        question: 'What if I just need someone to take care of me for a little while?',
        paragraphs: [
          "Then that's exactly where we can begin.",
          "Sometimes support looks like someone holding your baby while you take a peaceful shower. Sometimes it's a warm meal, a moment to rest, or a listening ear when you've had a difficult day.",
          "You don't have to earn care by doing everything yourself. You deserve to be nurtured simply because you matter.",
        ],
      },
      {
        question: 'Does a postpartum doula replace a nurse or healthcare provider?',
        paragraphs: [
          'No. Our role is to provide nonmedical support alongside your existing healthcare team. We do not diagnose, treat, or replace your obstetrician, midwife, pediatrician, nurse, or other healthcare professionals.',
          "When something requires medical attention or specialized care, we'll encourage you to contact the appropriate professional.",
        ],
      },
      {
        question: 'Can you support families transitioning home after a NICU stay?',
        paragraphs: [
          "We welcome a conversation about your family's unique needs as you prepare to bring your baby home. Together, we can explore whether our nonmedical support is appropriate for your family's care plan.",
          "Your baby's healthcare team remains responsible for any medical or specialized care.",
        ],
      },
    ],
  },
  {
    id: 'bloom',
    stageNumber: 4,
    title: 'The Bloom',
    subtitle: 'Embracing Motherhood',
    tagline: "You're growing into a new version of yourself.",
    intro:
      "The bloom represents the moments when you begin discovering what feels right for you and your family. It isn't about becoming the perfect parent. It's about building trust in yourself, embracing your own journey, and feeling supported along the way.",
    icon: 'local_florist',
    items: [
      {
        question: 'Will you tell me how to parent or what I should be doing?',
        paragraphs: [
          "Never. Our approach is compassionate, nonjudgmental, and centered around your family's values.",
          "We'll share information, offer encouragement, and help you explore options so you can make informed decisions. Our role is to support your choices, not make them for you.",
        ],
      },
      {
        question: 'Can you help us establish a routine?',
        paragraphs: [
          "We can help you explore gentle, flexible routines that fit your baby's needs and your family's lifestyle.",
          "Every baby is different, and what works today may change tomorrow. Together, we'll look for small ways to make daily life feel more manageable without adding unnecessary pressure.",
        ],
      },
      {
        question: 'What if our family has different parenting or feeding preferences?',
        paragraphs: [
          "We welcome your family's individuality. There is no single way to experience motherhood or parenthood.",
          "We'll listen to your preferences and work with your agreed care plan, respecting your family's values while keeping baby's safety and well-being in mind.",
        ],
      },
      {
        question: 'Do I need to prepare my house before you visit?',
        paragraphs: [
          "Not at all! Please don't feel that you need to clean, tidy, or have everything organized before we arrive.",
          "Your home is a place for your family to rest and adjust. We're here to offer support, not to make you feel as though you're hosting a guest.",
        ],
      },
      {
        question: 'What if my needs change during our time together?',
        paragraphs: [
          "That's completely understandable. Your needs may change as you recover, get to know your baby, and adjust to your new routines.",
          "We'll keep communication open and discuss how your scheduled support can adapt within the services and arrangements available.",
        ],
      },
    ],
  },
  {
    id: 'flourish',
    stageNumber: 5,
    title: 'The Flourish',
    subtitle: 'Thriving Beyond the Fourth Trimester',
    tagline: 'You deserve to thrive, not just survive.',
    intro:
      "The flourish represents the continued growth of you and your family beyond the earliest days. As your needs evolve, support may look different. Wherever you're headed next, we want you to feel encouraged, confident, and connected to the resources that can help you along the way.",
    icon: 'psychiatry',
    items: [
      {
        question: 'How long do families typically work with a postpartum doula?',
        paragraphs: [
          "Every family's journey is different. Some families want a little extra support during the first days at home, while others prefer consistent care for several weeks or months.",
          "We'll talk through your goals, schedule, and available services to find an arrangement that feels right for you.",
        ],
      },
      {
        question: 'Can I book just a few visits or extend my care?',
        paragraphs: [
          "You're welcome to reach out to discuss a shorter period of support or additional care. We can explore which arrangements are available based on your family's needs and our schedule.",
        ],
      },
      {
        question: 'What happens when our scheduled care comes to an end?',
        paragraphs: [
          'As our time together comes to a close, we can reflect on what has been helpful, answer remaining questions, and discuss resources that may be useful in your next chapter.',
          'Our hope is that you leave our care feeling supported, encouraged, and more confident in finding your own rhythm.',
        ],
      },
      {
        question: 'Where can I find additional support after doula care?',
        paragraphs: [
          'Sometimes a different kind of support is what you need next. When appropriate, we can help you identify resources such as lactation professionals, community support groups, or other qualified providers.',
          'You never have to stop asking for help simply because one chapter of care has ended.',
        ],
      },
    ],
  },
  {
    id: 'booking-payment',
    title: 'Booking & Payment',
    subtitle: 'Planning Your Care',
    icon: 'payments',
    items: [
      {
        question: 'Do you offer payment plans or sliding-scale options?',
        paragraphs: [
          'We believe families deserve access to compassionate postpartum support. Please reach out to discuss your budget, care needs, and any payment options that may be available.',
        ],
      },
      {
        question: 'Do you accept Carrot Fertility benefits?',
        paragraphs: [
          "If you're hoping to use Carrot benefits, we're happy to discuss your questions before booking. Eligibility and reimbursement depend on your individual benefit plan, the services requested, and applicable provider requirements.",
          'Please confirm coverage and documentation requirements directly with your benefits provider before booking.',
        ],
      },
    ],
  },
];

export const FAQ_REMINDER = {
  heading: 'A Little Reminder from New Bloom',
  paragraphs: [
    "You don't have to do it all. You don't have to have it all figured out. And you certainly don't have to pour from an empty cup.",
    'You deserve to be nurtured, supported, and cared for during this beautiful, sometimes overwhelming season of life.',
  ],
  highlight: "Wherever you are in your journey, there's room for you to bloom.",
  signOff: 'With care,',
  signature: 'New Bloom Doula Collective',
} as const;
