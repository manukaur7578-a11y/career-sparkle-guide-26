export interface Career {
  id: string;
  title: string;
  emoji: string;
  shortDescription: string;
  fullDescription: string;
  matchTraits: string[];
  courses: string[];
  skills: string[];
  jobRoles: string[];
  duration: string;
  growthOutlook: 'High' | 'Medium' | 'Stable';
  salaryRange: string;
  color: 'primary' | 'accent' | 'success';
}

export const careers: Career[] = [
  {
    id: 'software-engineering',
    title: 'Software Engineering',
    emoji: '💻',
    shortDescription: 'Build apps, websites, and systems that millions use daily',
    fullDescription: 'Software engineers design and create the digital world around us. From mobile apps to artificial intelligence, you\'ll solve complex problems and bring ideas to life through code. This career offers excellent job security, high salaries, and the flexibility to work from anywhere.',
    matchTraits: ['technical', 'logical', 'problem-solving', 'analytical', 'creative'],
    courses: ['Computer Science', 'Software Engineering', 'Information Technology', 'Data Science'],
    skills: ['Programming', 'Problem Solving', 'Logical Thinking', 'Teamwork', 'Continuous Learning'],
    jobRoles: ['Frontend Developer', 'Backend Developer', 'Full Stack Engineer', 'Mobile Developer', 'DevOps Engineer'],
    duration: '4 years (Bachelor\'s)',
    growthOutlook: 'High',
    salaryRange: '$70K - $150K+',
    color: 'primary',
  },
  {
    id: 'medicine',
    title: 'Medicine & Healthcare',
    emoji: '🩺',
    shortDescription: 'Heal and care for people, making a direct impact on lives',
    fullDescription: 'A career in medicine means dedicating your life to helping others. Whether as a doctor, nurse, or specialist, you\'ll diagnose illnesses, provide treatments, and be there during people\'s most vulnerable moments. It\'s challenging but incredibly rewarding.',
    matchTraits: ['caring', 'empathetic', 'analytical', 'service', 'hands-on'],
    courses: ['Medicine (MBBS/MD)', 'Nursing', 'Pharmacy', 'Public Health', 'Biomedical Science'],
    skills: ['Critical Thinking', 'Empathy', 'Communication', 'Attention to Detail', 'Stress Management'],
    jobRoles: ['Doctor', 'Surgeon', 'Nurse', 'Pharmacist', 'Medical Researcher'],
    duration: '5-7 years (Medical Degree)',
    growthOutlook: 'High',
    salaryRange: '$60K - $300K+',
    color: 'success',
  },
  {
    id: 'design',
    title: 'Design & Creative Arts',
    emoji: '🎨',
    shortDescription: 'Shape how products and experiences look and feel',
    fullDescription: 'Designers are the creative minds behind everything from websites to movie posters. You\'ll use visual thinking to solve problems, create beautiful experiences, and communicate ideas. This field blends artistic talent with practical problem-solving.',
    matchTraits: ['creative', 'visual', 'artistic', 'expressive', 'design'],
    courses: ['Graphic Design', 'UX/UI Design', 'Industrial Design', 'Fine Arts', 'Animation'],
    skills: ['Creativity', 'Visual Communication', 'Software Proficiency', 'User Empathy', 'Presentation'],
    jobRoles: ['Graphic Designer', 'UX Designer', 'Art Director', 'Brand Designer', 'Motion Designer'],
    duration: '3-4 years (Bachelor\'s)',
    growthOutlook: 'High',
    salaryRange: '$50K - $120K+',
    color: 'accent',
  },
  {
    id: 'business',
    title: 'Business & Management',
    emoji: '📊',
    shortDescription: 'Lead teams, drive strategy, and build successful companies',
    fullDescription: 'Business professionals keep organizations running smoothly. From marketing to finance to operations, you\'ll develop strategies, lead teams, and make decisions that shape company success. It\'s perfect for natural leaders who love working with people.',
    matchTraits: ['leadership', 'social', 'management', 'strategic', 'organized'],
    courses: ['Business Administration', 'Marketing', 'Finance', 'Economics', 'Entrepreneurship'],
    skills: ['Leadership', 'Communication', 'Analytical Thinking', 'Negotiation', 'Strategic Planning'],
    jobRoles: ['Marketing Manager', 'Financial Analyst', 'Consultant', 'Product Manager', 'Entrepreneur'],
    duration: '4 years (Bachelor\'s)',
    growthOutlook: 'Medium',
    salaryRange: '$55K - $150K+',
    color: 'primary',
  },
  {
    id: 'psychology',
    title: 'Psychology & Counseling',
    emoji: '🧠',
    shortDescription: 'Understand the human mind and help people thrive',
    fullDescription: 'Psychologists and counselors help people navigate life\'s challenges, from mental health issues to relationship problems. You\'ll learn about human behavior, develop deep listening skills, and create real change in people\'s lives.',
    matchTraits: ['empathetic', 'social', 'counseling', 'analytical', 'caring'],
    courses: ['Psychology', 'Counseling', 'Clinical Psychology', 'Social Work', 'Behavioral Science'],
    skills: ['Active Listening', 'Empathy', 'Critical Analysis', 'Communication', 'Patience'],
    jobRoles: ['Clinical Psychologist', 'Counselor', 'Therapist', 'School Psychologist', 'Researcher'],
    duration: '4-6 years (Bachelor\'s + Master\'s)',
    growthOutlook: 'High',
    salaryRange: '$50K - $100K+',
    color: 'success',
  },
  {
    id: 'engineering',
    title: 'Engineering',
    emoji: '⚙️',
    shortDescription: 'Design and build the infrastructure of tomorrow',
    fullDescription: 'Engineers apply science and math to solve real-world problems. Whether designing bridges, developing renewable energy, or creating new materials, you\'ll have the satisfaction of seeing your work become reality.',
    matchTraits: ['technical', 'analytical', 'practical', 'hands-on', 'problem-solving'],
    courses: ['Mechanical Engineering', 'Civil Engineering', 'Electrical Engineering', 'Chemical Engineering', 'Aerospace Engineering'],
    skills: ['Mathematical Reasoning', 'Technical Drawing', 'Problem Solving', 'Project Management', 'Attention to Detail'],
    jobRoles: ['Mechanical Engineer', 'Civil Engineer', 'Electrical Engineer', 'Project Engineer', 'Research Engineer'],
    duration: '4 years (Bachelor\'s)',
    growthOutlook: 'Medium',
    salaryRange: '$65K - $130K+',
    color: 'primary',
  },
  {
    id: 'law',
    title: 'Law & Legal Studies',
    emoji: '⚖️',
    shortDescription: 'Fight for justice and navigate complex legal systems',
    fullDescription: 'Legal professionals protect rights, resolve disputes, and shape policies. You\'ll develop sharp analytical and persuasion skills while working on cases that can change lives. It\'s intellectually challenging and socially impactful.',
    matchTraits: ['analytical', 'communication', 'research', 'logical', 'humanities'],
    courses: ['Law (LLB)', 'Legal Studies', 'Political Science', 'Criminal Justice', 'International Law'],
    skills: ['Critical Thinking', 'Persuasion', 'Research', 'Writing', 'Public Speaking'],
    jobRoles: ['Lawyer', 'Judge', 'Legal Advisor', 'Paralegal', 'Legal Consultant'],
    duration: '5-7 years (Bachelor\'s + Law School)',
    growthOutlook: 'Stable',
    salaryRange: '$60K - $200K+',
    color: 'accent',
  },
  {
    id: 'education',
    title: 'Education & Teaching',
    emoji: '📚',
    shortDescription: 'Shape young minds and inspire the next generation',
    fullDescription: 'Teachers have one of the most important jobs in society. You\'ll guide students through their learning journey, adapt to different needs, and witness the incredible reward of seeing someone truly understand something for the first time.',
    matchTraits: ['social', 'caring', 'communication', 'patient', 'empathetic'],
    courses: ['Education', 'Teaching', 'Special Education', 'Educational Psychology', 'Subject Specialization'],
    skills: ['Communication', 'Patience', 'Creativity', 'Organization', 'Adaptability'],
    jobRoles: ['Teacher', 'Professor', 'Education Consultant', 'Curriculum Developer', 'School Administrator'],
    duration: '4 years (Bachelor\'s + Teaching Credential)',
    growthOutlook: 'Stable',
    salaryRange: '$40K - $80K+',
    color: 'success',
  },
  {
    id: 'environmental',
    title: 'Environmental Science',
    emoji: '🌍',
    shortDescription: 'Protect our planet and fight climate change',
    fullDescription: 'Environmental scientists work to understand and protect our natural world. You\'ll research ecosystems, develop sustainable solutions, and influence policies that impact the future of our planet. It\'s meaningful work with global impact.',
    matchTraits: ['analytical', 'research', 'purpose', 'social-impact', 'curious'],
    courses: ['Environmental Science', 'Sustainability', 'Climate Science', 'Ecology', 'Conservation Biology'],
    skills: ['Data Analysis', 'Research', 'Problem Solving', 'Communication', 'Field Work'],
    jobRoles: ['Environmental Scientist', 'Sustainability Consultant', 'Conservation Officer', 'Climate Analyst', 'Policy Advisor'],
    duration: '4 years (Bachelor\'s)',
    growthOutlook: 'High',
    salaryRange: '$50K - $100K+',
    color: 'success',
  },
  {
    id: 'media',
    title: 'Media & Communications',
    emoji: '📱',
    shortDescription: 'Tell stories and shape public conversation',
    fullDescription: 'Media professionals create content that informs, entertains, and connects people. From journalism to social media marketing, you\'ll master the art of storytelling and communication in our digital age.',
    matchTraits: ['creative', 'communication', 'verbal', 'expressive', 'social'],
    courses: ['Journalism', 'Mass Communication', 'Media Studies', 'Public Relations', 'Digital Marketing'],
    skills: ['Writing', 'Storytelling', 'Social Media', 'Video Production', 'Public Speaking'],
    jobRoles: ['Journalist', 'Content Creator', 'PR Specialist', 'Social Media Manager', 'Video Producer'],
    duration: '3-4 years (Bachelor\'s)',
    growthOutlook: 'Medium',
    salaryRange: '$40K - $90K+',
    color: 'accent',
  },
];

export function calculateCareerMatches(answers: Record<string, string[]>): Career[] {
  const traitCounts: Record<string, number> = {};
  
  // Count all selected traits
  Object.values(answers).flat().forEach(trait => {
    traitCounts[trait] = (traitCounts[trait] || 0) + 1;
  });
  
  // Score each career based on matching traits
  const scoredCareers = careers.map(career => {
    const score = career.matchTraits.reduce((acc, trait) => {
      return acc + (traitCounts[trait] || 0);
    }, 0);
    return { career, score };
  });
  
  // Sort by score and return top 5
  return scoredCareers
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
    .map(({ career }) => career);
}
