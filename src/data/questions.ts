export interface Question {
  id: string;
  category: 'interests' | 'personality' | 'workstyle' | 'values';
  question: string;
  subtitle?: string;
  options: {
    id: string;
    text: string;
    emoji: string;
    traits: string[];
  }[];
}

export const questions: Question[] = [
  // Interests
  {
    id: 'q1',
    category: 'interests',
    question: 'Which school subject makes you lose track of time?',
    subtitle: 'Pick the one you genuinely enjoy most',
    options: [
      { id: 'a', text: 'Math & Science', emoji: '🔬', traits: ['analytical', 'technical', 'logical'] },
      { id: 'b', text: 'Art & Design', emoji: '🎨', traits: ['creative', 'visual', 'artistic'] },
      { id: 'c', text: 'Languages & Literature', emoji: '📚', traits: ['communication', 'verbal', 'humanities'] },
      { id: 'd', text: 'Social Studies & History', emoji: '🌍', traits: ['social', 'research', 'humanities'] },
    ],
  },
  {
    id: 'q2',
    category: 'interests',
    question: 'How do you spend your free time?',
    subtitle: 'What naturally draws your attention',
    options: [
      { id: 'a', text: 'Building or fixing things', emoji: '🔧', traits: ['technical', 'hands-on', 'practical'] },
      { id: 'b', text: 'Creating content or art', emoji: '✨', traits: ['creative', 'artistic', 'expressive'] },
      { id: 'c', text: 'Helping friends with problems', emoji: '💬', traits: ['social', 'empathetic', 'counseling'] },
      { id: 'd', text: 'Reading or researching topics', emoji: '🔍', traits: ['analytical', 'research', 'curious'] },
    ],
  },
  {
    id: 'q3',
    category: 'interests',
    question: 'What type of projects excite you most?',
    options: [
      { id: 'a', text: 'Solving puzzles or coding', emoji: '💻', traits: ['technical', 'logical', 'problem-solving'] },
      { id: 'b', text: 'Designing or making things look great', emoji: '🎯', traits: ['creative', 'visual', 'design'] },
      { id: 'c', text: 'Leading or organizing teams', emoji: '👥', traits: ['leadership', 'social', 'management'] },
      { id: 'd', text: 'Researching and writing', emoji: '📝', traits: ['research', 'analytical', 'communication'] },
    ],
  },
  // Personality
  {
    id: 'q4',
    category: 'personality',
    question: 'At a party, you\'re usually...',
    subtitle: 'Be honest about your natural tendency',
    options: [
      { id: 'a', text: 'The life of the party!', emoji: '🎉', traits: ['extrovert', 'social', 'energetic'] },
      { id: 'b', text: 'Chatting with a few close friends', emoji: '☕', traits: ['ambivert', 'balanced', 'thoughtful'] },
      { id: 'c', text: 'Observing and people-watching', emoji: '👀', traits: ['introvert', 'observant', 'analytical'] },
      { id: 'd', text: 'Looking for the exit', emoji: '🚪', traits: ['introvert', 'independent', 'focused'] },
    ],
  },
  {
    id: 'q5',
    category: 'personality',
    question: 'When making decisions, you rely more on...',
    options: [
      { id: 'a', text: 'Logic and facts', emoji: '🧠', traits: ['analytical', 'logical', 'objective'] },
      { id: 'b', text: 'Gut feeling and intuition', emoji: '💫', traits: ['intuitive', 'creative', 'instinctive'] },
      { id: 'c', text: 'How others will be affected', emoji: '❤️', traits: ['empathetic', 'social', 'caring'] },
      { id: 'd', text: 'What\'s worked before', emoji: '📊', traits: ['practical', 'structured', 'traditional'] },
    ],
  },
  {
    id: 'q6',
    category: 'personality',
    question: 'When facing a challenge, you typically...',
    options: [
      { id: 'a', text: 'Dive right in and figure it out', emoji: '🚀', traits: ['proactive', 'adventurous', 'hands-on'] },
      { id: 'b', text: 'Plan carefully before starting', emoji: '📋', traits: ['organized', 'strategic', 'methodical'] },
      { id: 'c', text: 'Ask others for advice first', emoji: '🤝', traits: ['collaborative', 'social', 'team-oriented'] },
      { id: 'd', text: 'Research all possible solutions', emoji: '🔎', traits: ['analytical', 'thorough', 'research'] },
    ],
  },
  // Work Style
  {
    id: 'q7',
    category: 'workstyle',
    question: 'Your ideal work environment is...',
    options: [
      { id: 'a', text: 'A busy office with lots of people', emoji: '🏢', traits: ['social', 'collaborative', 'energetic'] },
      { id: 'b', text: 'A quiet space to focus deeply', emoji: '🎧', traits: ['independent', 'focused', 'analytical'] },
      { id: 'c', text: 'Outdoors or on the move', emoji: '🌳', traits: ['active', 'adventurous', 'hands-on'] },
      { id: 'd', text: 'A creative studio or workshop', emoji: '🎨', traits: ['creative', 'artistic', 'expressive'] },
    ],
  },
  {
    id: 'q8',
    category: 'workstyle',
    question: 'You prefer work that is...',
    options: [
      { id: 'a', text: 'Different every day', emoji: '🎲', traits: ['flexible', 'adventurous', 'variety'] },
      { id: 'b', text: 'Predictable and structured', emoji: '📅', traits: ['organized', 'structured', 'reliable'] },
      { id: 'c', text: 'Focused on helping people', emoji: '🩺', traits: ['caring', 'social', 'service'] },
      { id: 'd', text: 'Centered on creating things', emoji: '🛠️', traits: ['creative', 'maker', 'technical'] },
    ],
  },
  // Values
  {
    id: 'q9',
    category: 'values',
    question: 'What matters most in a career?',
    options: [
      { id: 'a', text: 'Making a positive impact', emoji: '🌟', traits: ['purpose', 'social-impact', 'meaningful'] },
      { id: 'b', text: 'Financial stability', emoji: '💰', traits: ['practical', 'security', 'stability'] },
      { id: 'c', text: 'Creative freedom', emoji: '🦋', traits: ['creative', 'freedom', 'expressive'] },
      { id: 'd', text: 'Continuous learning', emoji: '📈', traits: ['growth', 'learning', 'ambitious'] },
    ],
  },
  {
    id: 'q10',
    category: 'values',
    question: 'In 10 years, you want to be known for...',
    subtitle: 'Your ultimate aspiration',
    options: [
      { id: 'a', text: 'Being an expert in your field', emoji: '🏆', traits: ['expertise', 'mastery', 'technical'] },
      { id: 'b', text: 'Leading and inspiring others', emoji: '👑', traits: ['leadership', 'influence', 'management'] },
      { id: 'c', text: 'Creating something innovative', emoji: '💡', traits: ['innovation', 'creative', 'entrepreneurial'] },
      { id: 'd', text: 'Making the world better', emoji: '🌍', traits: ['purpose', 'social-impact', 'humanitarian'] },
    ],
  },
];

export const categoryLabels: Record<Question['category'], string> = {
  interests: 'Your Interests',
  personality: 'Your Personality',
  workstyle: 'Work Style',
  values: 'Your Values',
};
