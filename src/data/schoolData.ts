export const SCHOOL_INFO = {
  name: 'Unnati Public School',
  tagline: 'Better Education Begins in Childhood.',
  motto: 'Learn · Grow · Succeed',
  medium: 'English Medium',
  classes: 'Play Group to Class 5',
  approach: 'CBSE Pattern',
  address: 'Balwahat, Balwahat Chowk, By Pass Road, Saharsa, Bihar, India',
  shortAddress: 'Balwahat Chowk, By Pass Road, Saharsa, Bihar',
  email: 'unnatipublicschool2@gmail.com',
  phoneDisplay: '8210596091',
  phoneHref: 'tel:+918210596091',
  secondaryPhoneDisplay: '6207029025',
  secondaryPhoneHref: 'tel:+916207029025',
  whatsappNumber: '918210596091',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Balwahat+Chowk+By+Pass+Road+Saharsa+Bihar',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Balwahat%20Chowk%2C%20Saharsa%2C%20Bihar%2C%20India&t=&z=14&ie=UTF8&iwloc=&output=embed',
  visitingHours: 'Monday – Saturday · 8:00 AM to 2:00 PM',
};

export const SCHOOL_IMAGES = {
  logo: '/assets/aistudio/image_47aab37d.png',
  schoolSignage: '/assets/aistudio/image_e1985df8.png',
  realStudents: '/assets/aistudio/real_students_framed.png',
  sushilKumar: '/assets/aistudio/sushil_kumar.png',
  vikashKumar: '/assets/aistudio/vikash_kumar.png',
  heroCampus: '/src/assets/images/hero_school_campus_1797665513487.jpg',
  classroomLearning: '/src/assets/images/about_classroom_learning_1797665515762.jpg',
  smartClass: '/src/assets/images/facility_smart_class_1797665516498.jpg',
  earlyYearsPlay: '/src/assets/images/gallery_early_years_play_1797665516905.jpg',
  creativeArts: '/src/assets/images/gallery_creative_arts_1797665517400.jpg',
  campusSports: '/src/assets/images/gallery_campus_sports_1797665516739.jpg',
};

export interface LeaderProfile {
  id: string;
  index: string;
  name: string;
  role: string;
  subtitle: string;
  leadText: string;
  bodyText: string;
  pillars: string[];
  visionQuote: string;
  image: string;
  imageAlt: string;
}

export const LEADERS: LeaderProfile[] = [
  {
    id: 'sushil-kumar',
    index: '01',
    name: 'Sushil Kumar',
    role: 'Founder & Director',
    subtitle: 'Mathematics Expert · Mentor · Educational Leader',
    leadText:
      'With deep expertise in Mathematics and logical reasoning, Sushil Kumar brings academic excellence, innovative teaching, and a clear commitment to student development.',
    bodyText:
      'His vision goes beyond examinations: to develop learners who understand, think, create, and lead.',
    pillars: [
      'Mathematics',
      'Logical reasoning',
      'Academic excellence',
      'Mentorship',
    ],
    visionQuote:
      'To build capable, confident, and values-led learners for the future.',
    image: SCHOOL_IMAGES.sushilKumar,
    imageAlt: 'Portrait of Sushil Kumar, Founder and Director of Unnati Public School',
  },
  {
    id: 'vikash-kumar',
    index: '02',
    name: 'Mr. Vikash Kumar',
    role: 'Co-Founder & Managing Director',
    subtitle: 'Strategic Leader · Education Visionary · Institution Builder',
    leadText:
      'Mr. Vikash Kumar provides forward-looking leadership for a modern, disciplined, and progressive learning environment.',
    bodyText:
      'His goal is an institution where knowledge meets character, innovation meets values, and every child receives an opportunity to rise.',
    pillars: [
      'Institutional development',
      'Future-ready education',
      'Quality',
      'Discipline',
    ],
    visionQuote:
      'To create a modern, disciplined, and progressive institution for every learner.',
    image: SCHOOL_IMAGES.vikashKumar,
    imageAlt: 'Portrait of Mr. Vikash Kumar, Co-Founder and Managing Director of Unnati Public School',
  },
];

export interface AcademicStage {
  id: string;
  label: string;
  title: string;
  ageRange: string;
  summary: string;
  approach: string;
  highlights: string[];
  dailyRhythm: string[];
  image: string;
  imageAlt: string;
}

export const ACADEMIC_STAGES: AcademicStage[] = [
  {
    id: 'play-group',
    label: 'Play Group',
    title: 'Play Group',
    ageRange: '2.5 – 3.5 Years',
    summary:
      'A gentle, joyful first step outside home where toddlers build trust, listening habits, sensory coordination, and cheerful social routines through guided play.',
    approach: 'Play-way and sensory discovery',
    highlights: [
      'Early speech, rhymes, and picture-story circle time',
      'Fine-motor activities with blocks, clay, and sorting beads',
      'Warm teacher-child bonding and positive toilet/hygiene habits',
      'Music, movement, and calm outdoor play every morning',
    ],
    dailyRhythm: [
      'Morning greeting & prayers',
      'Sensory & block play',
      'Rhyme & story session',
      'Snack break & social manners',
    ],
    image: SCHOOL_IMAGES.earlyYearsPlay,
    imageAlt: 'Young Play Group children learning with colorful wooden blocks and picture books',
  },
  {
    id: 'nursery',
    label: 'Nursery',
    title: 'Nursery',
    ageRange: '3.5 – 4.5 Years',
    summary:
      'Children begin connecting spoken English with sounds, letters, shapes, and numbers while growing more independent, expressive, and curious each week.',
    approach: 'Activity-based early literacy & numeracy',
    highlights: [
      'Phonics readiness, letter tracing, and everyday English vocabulary',
      'Counting, shape recognition, colours, and size comparisons',
      'Creative colouring, finger painting, and paper-tearing crafts',
      'Sharing, turn-taking, and confidence in speaking simple sentences',
    ],
    dailyRhythm: [
      'Assembly & phonics warm-up',
      'Hands-on numeracy corner',
      'Art & craft exploration',
      'Outdoor games & wind-down',
    ],
    image: SCHOOL_IMAGES.earlyYearsPlay,
    imageAlt: 'Nursery students smiling around a sunlit classroom table with abacus and storybooks',
  },
  {
    id: 'lkg',
    label: 'LKG',
    title: 'Lower Kindergarten (LKG)',
    ageRange: '4.5 – 5.5 Years',
    summary:
      'A structured yet playful bridge into foundational reading, writing, and number work, nurturing focus, neat presentation, and genuine curiosity.',
    approach: 'Guided foundational skills (CBSE aligned)',
    highlights: [
      'English phonics blending, sight words, and simple reading practice',
      'Hindi varnamala introduction alongside fluent English speaking',
      'Number writing, early addition concepts, and pattern games',
      'Nature awareness, good manners, and show-and-tell confidence',
    ],
    dailyRhythm: [
      'Conversation & phonics',
      'Guided writing practice',
      'Visual digital storytelling',
      'Craft & playground session',
    ],
    image: SCHOOL_IMAGES.creativeArts,
    imageAlt: 'Young kindergarten children doing painting and craft activities together',
  },
  {
    id: 'ukg',
    label: 'UKG',
    title: 'Upper Kindergarten (UKG)',
    ageRange: '5.5 – 6.5 Years',
    summary:
      'Prepares every learner smoothly for Class 1 with confident reading fluency, independent writing habits, mental maths readiness, and classroom responsibility.',
    approach: 'School-readiness with digital reinforcement',
    highlights: [
      'Reading short stories, sentence framing, and clear pronunciation',
      'Addition, subtraction, time basics, and measurement through objects',
      'Environmental awareness through observation charts and activities',
      'Stage recitation, group games, and disciplined notebook care',
    ],
    dailyRhythm: [
      'Reading aloud & comprehension',
      'Concept maths with manipulatives',
      'Interactive smart board lesson',
      'Sports, music & reflection',
    ],
    image: SCHOOL_IMAGES.classroomLearning,
    imageAlt: 'Teacher gently guiding young students writing in notebooks inside a bright classroom',
  },
  {
    id: 'classes-1-5',
    label: 'Classes 1 – 5',
    title: 'Primary Wing (Classes 1 to 5)',
    ageRange: '6 – 11 Years',
    summary:
      'Comprehensive CBSE-pattern English Medium schooling that builds rock-solid fundamentals across languages, mathematics, science, social studies, and computer literacy.',
    approach: 'Concept-first CBSE curriculum with digital classrooms',
    highlights: [
      'Strong command of English grammar, composition, and spoken expression',
      'Conceptual Mathematics, Science experiments, and Environmental Studies',
      'Hindi language mastery, General Knowledge, and Moral Values',
      'Regular Olympiad-style quizzes, projects, debates, and physical education',
    ],
    dailyRhythm: [
      'Morning assembly & news reading',
      'Core subject conceptual blocks',
      'Smart-class visual reinforcement',
      'Co-curricular, sports & library',
    ],
    image: SCHOOL_IMAGES.smartClass,
    imageAlt: 'Primary school students raising hands during an interactive smart classroom lesson on the solar system',
  },
];

export type FacilityCategory =
  | 'All'
  | 'Learning'
  | 'Safety & Care'
  | 'Campus & Support'
  | 'Co-Curricular';

export interface FacilityItem {
  id: string;
  title: string;
  description: string;
  detail: string;
  category: Exclude<FacilityCategory, 'All'>;
  iconKey:
    | 'monitor'
    | 'camera'
    | 'droplets'
    | 'sparkles'
    | 'bus'
    | 'home'
    | 'laptop'
    | 'book'
    | 'trophy'
    | 'cpu'
    | 'library'
    | 'heart'
    | 'palette'
    | 'messages'
    | 'zap'
    | 'sun'
    | 'playground';
  featured?: boolean;
}

export const FACILITIES: FacilityItem[] = [
  {
    id: 'smart-classes',
    title: 'Smart Classes',
    description:
      'Interactive digital boards bring diagrams, stories, phonics, and science concepts vividly to life in bright, ventilated classrooms.',
    detail: 'Visual, engaging lessons tailored for young minds',
    category: 'Learning',
    iconKey: 'monitor',
    featured: true,
  },
  {
    id: 'interactive-digital',
    title: 'Interactive Digital Learning',
    description:
      'Audio-visual modules, animated storytelling, and guided digital exercises reinforce daily lessons and keep children actively curious.',
    detail: 'Balanced screen time paired with hands-on practice',
    category: 'Learning',
    iconKey: 'laptop',
  },
  {
    id: 'computer-lab',
    title: 'Computer Lab',
    description:
      'Child-friendly desktop systems introduce basic computer literacy, keyboard skills, creative drawing, and guided educational software.',
    detail: 'Supervised digital readiness from primary grades',
    category: 'Learning',
    iconKey: 'cpu',
  },
  {
    id: 'library',
    title: 'Library & Reading Corner',
    description:
      'Curated picture storybooks, English and Hindi readers, encyclopaedias, and quiet reading periods nurture a lasting love of books.',
    detail: 'Age-appropriate reading for Play Group to Class 5',
    category: 'Learning',
    iconKey: 'library',
  },
  {
    id: 'classroom-activities',
    title: 'Classroom Activities',
    description:
      'Group projects, flashcards, storytelling, quizzes, and clay or block exercises turn everyday lessons into memorable discoveries.',
    detail: 'Child-centred, participatory pedagogy',
    category: 'Learning',
    iconKey: 'book',
  },
  {
    id: 'cctv',
    title: 'CCTV Surveillance',
    description:
      'Campus-wide CCTV monitoring across corridors, entry gates, and key activity zones ensures a secure and transparent environment.',
    detail: '24/7 campus safety oversight',
    category: 'Safety & Care',
    iconKey: 'camera',
  },
  {
    id: 'drinking-water',
    title: 'Safe Drinking Water',
    description:
      'Purified, hygienically maintained RO drinking water stations are positioned safely at child-friendly heights throughout the campus.',
    detail: 'Regularly tested and filtered supply',
    category: 'Safety & Care',
    iconKey: 'droplets',
  },
  {
    id: 'hygiene',
    title: 'Clean & Hygienic Environment',
    description:
      'Daily sanitised classrooms, clean washrooms, fresh ventilation, and green outdoor spaces promote healthy daily habits for every child.',
    detail: 'Supervised housekeeping & child-safe interiors',
    category: 'Safety & Care',
    iconKey: 'sparkles',
  },
  {
    id: 'first-aid',
    title: 'First Aid & Medical Support',
    description:
      'Well-stocked first-aid supplies, attentive trained staff for minor care, and periodic basic health and hygiene awareness checks.',
    detail: 'Prompt care and immediate parent notification',
    category: 'Safety & Care',
    iconKey: 'heart',
  },
  {
    id: 'transport',
    title: 'School Transportation',
    description:
      'Reliable, supervised school transport connecting Balwahat Chowk, By Pass Road, and surrounding Saharsa neighbourhoods safely.',
    detail: 'Careful drivers and punctual morning/afternoon routes',
    category: 'Campus & Support',
    iconKey: 'bus',
  },
  {
    id: 'hostel',
    title: 'Hostel Facilities',
    description:
      'A disciplined, home-like residential facility offering caring supervision, balanced nutritious meals, and structured evening study hours.',
    detail: 'Safe boarding care for outstation families',
    category: 'Campus & Support',
    iconKey: 'home',
  },
  {
    id: 'power-backup',
    title: 'Power Backup & Airy Rooms',
    description:
      'Uninterrupted electricity backup for fans, lights, and smart boards inside well-ventilated classrooms keeps study comfortable all year.',
    detail: 'Inverter/generator support during school hours',
    category: 'Campus & Support',
    iconKey: 'zap',
  },
  {
    id: 'parent-connect',
    title: 'Parent-Teacher Communication',
    description:
      'Scheduled PTMs, daily student diaries, and responsive phone or WhatsApp updates keep families closely connected with progress.',
    detail: 'Transparent attendance & academic feedback',
    category: 'Campus & Support',
    iconKey: 'messages',
  },
  {
    id: 'playground',
    title: 'Playground & Sports Area',
    description:
      'A safe, enclosed outdoor ground where children enjoy daily morning exercise, races, ball games, and active teamwork.',
    detail: 'Supervised physical fitness and outdoor play',
    category: 'Co-Curricular',
    iconKey: 'playground',
  },
  {
    id: 'art-music',
    title: 'Art, Music & Dance',
    description:
      'Regular sessions in drawing, painting, paper craft, rhymes, music, and stage performances encourage joyful creative expression.',
    detail: 'Annual cultural programmes and exhibitions',
    category: 'Co-Curricular',
    iconKey: 'palette',
  },
  {
    id: 'yoga-assembly',
    title: 'Yoga & Morning Assembly',
    description:
      'Daily prayer, pledge, English news reading, thought of the day, and gentle yoga drills build focus, posture, and calm discipline.',
    detail: 'Positive start to every school morning',
    category: 'Co-Curricular',
    iconKey: 'sun',
  },
  {
    id: 'extracurricular',
    title: 'Extracurricular Activities',
    description:
      'Spelling bees, storytelling contests, quizzes, festival celebrations, and group competitions nurture well-rounded confidence.',
    detail: 'Creativity, teamwork, and stage readiness',
    category: 'Co-Curricular',
    iconKey: 'trophy',
  },
];

export type GalleryCategory = 'All' | 'Campus' | 'Classrooms' | 'Activities';

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, 'All'>;
  image: string;
  alt: string;
  wide?: boolean;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'real-students-campus',
    title: 'Our Students at Unnati Public School',
    caption: 'Young learners in official Unnati Public School winter uniform at our Balwahat campus in Saharsa.',
    category: 'Campus',
    image: SCHOOL_IMAGES.realStudents,
    alt: 'Students of Unnati Public School wearing yellow and navy winter hoodies with the school emblem',
    wide: true,
  },
  {
    id: 'school-facade-signage',
    title: 'Unnati Public School Facade & Signage',
    caption: 'Welcoming Play, Learn, Grow identity at our English Medium Nursery to Class 5 campus.',
    category: 'Campus',
    image: SCHOOL_IMAGES.schoolSignage,
    alt: 'Unnati Public School colorful signboard showing Play Learn Grow',
  },
  {
    id: 'campus-morning',
    title: 'Morning Arrival at Campus',
    caption: 'Bright courtyard, manicured green lawn, and welcoming teachers greeting students each morning.',
    category: 'Campus',
    image: SCHOOL_IMAGES.heroCampus,
    alt: 'Students walking joyfully across the sunlit green lawn of Unnati Public School campus',
  },
  {
    id: 'smart-board-lesson',
    title: 'Interactive Smart Classroom',
    caption: 'Students exploring the solar system through visual digital lessons and open classroom discussion.',
    category: 'Classrooms',
    image: SCHOOL_IMAGES.smartClass,
    alt: 'Indian primary students raising hands during an interactive solar system smart class lesson',
  },
  {
    id: 'early-years-discovery',
    title: 'Play Group & Nursery Discovery',
    caption: 'Hands-on building blocks, abacus beads, and picture storybooks encouraging joyful early learning.',
    category: 'Classrooms',
    image: SCHOOL_IMAGES.earlyYearsPlay,
    alt: 'Preschool children learning with wooden building blocks, abacus, and storybooks',
  },
  {
    id: 'personal-attention',
    title: 'Individual Teacher Guidance',
    caption: 'Focused classroom attention helping every young learner build neat handwriting and strong concepts.',
    category: 'Classrooms',
    image: SCHOOL_IMAGES.classroomLearning,
    alt: 'Teacher bending down to assist a young student writing in her notebook',
  },
  {
    id: 'art-and-craft',
    title: 'Art, Painting & Craft Studio',
    caption: 'Students expressing creativity with watercolors, paper collage, and collaborative classroom projects.',
    category: 'Activities',
    image: SCHOOL_IMAGES.creativeArts,
    alt: 'Smiling students painting with watercolors and doing paper crafts in a sunlit activity room',
  },
  {
    id: 'outdoor-sports',
    title: 'Sports & Physical Education',
    caption: 'Energetic outdoor races, teamwork games, and morning drills on our clean, fenced green playground.',
    category: 'Activities',
    image: SCHOOL_IMAGES.campusSports,
    alt: 'Students running races and clapping happily during morning outdoor sports on a green school ground',
    wide: true,
  },
];

export const ADMISSION_STEPS = [
  {
    step: '01',
    title: 'Submit Enquiry',
    detail: 'Share your child’s details online, via WhatsApp, or at the school office near Balwahat Chowk.',
  },
  {
    step: '02',
    title: 'Campus Visit',
    detail: 'Meet our principal and teachers, explore the smart classrooms, and inspect safety and transport facilities.',
  },
  {
    step: '03',
    title: 'Gentle Interaction',
    detail: 'A friendly, stress-free conversation with the child to understand comfort level and grade readiness.',
  },
  {
    step: '04',
    title: 'Enrolment & Welcome',
    detail: 'Complete simple documentation (birth certificate, photos, previous report card if applicable) to confirm admission.',
  },
];

export const CLASS_OPTIONS = [
  'Play Group',
  'Nursery',
  'LKG',
  'UKG',
  'Class 1',
  'Class 2',
  'Class 3',
  'Class 4',
  'Class 5',
];
