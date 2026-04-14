// 量表相关类型
export interface Question {
  id: number;
  text: string;
  options: Option[];
}

export interface Option {
  value: number;
  label: string;
}

export interface Scale {
  id: string;
  name: string;
  description: string;
  shortDescription: string;
  image: string;
  questions: Question[];
  scoringRules: ScoringRule[];
  interpretations: Interpretation[];
  totalQuestions: number;
}

export interface ScoringRule {
  minScore: number;
  maxScore: number;
  level: string;
  color: string;
  description: string;
  suggestions: string[];
}

export interface Interpretation {
  dimension: string;
  description: string;
}

// 测评记录
export interface TestRecord {
  id: string;
  scaleId: string;
  scaleName: string;
  score: number;
  level: string;
  color: string;
  answers: number[];
  timestamp: number;
  suggestions: string[];
}

// 干预资源
export interface InterventionResource {
  id: string;
  type: 'breathing' | 'meditation' | 'music' | 'hotline' | 'cbt' | 'pmr';
  title: string;
  description: string;
  duration?: string;
  icon: string;
  content?: string;
  contact?: string;
}

// 用户数据
export interface UserStats {
  totalTests: number;
  lastTestDate: number | null;
  testHistory: TestRecord[];
  favoriteResources: string[];
  moodHistory: DailyMood[];
  achievements: string[];
  meditationMinutes: number;
  breathingCount: number;
  articlesRead: string[];
}

// 每日心情
export interface DailyMood {
  id: string;
  date: string;
  mood: string;
  emoji: string;
  color: string;
  note?: string;
  tags?: string[];
  timestamp: number;
}

// 社区分享
export interface CommunityPost {
  id: string;
  content: string;
  anonymous: boolean;
  nickname?: string;
  timestamp: number;
  likes: number;
  comments: number;
}

// 文章
export interface Article {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: string;
  tags: string[];
  image: string;
  readTime: string;
  timestamp: number;
}

// 成就
export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  condition: string;
  unlocked: boolean;
  unlockedAt?: number;
}

// 睡眠计划
export interface SleepPlanDay {
  day: number;
  title: string;
  tasks: string[];
  completed?: boolean;
}

export interface SleepPlan {
  title: string;
  description: string;
  duration: string;
  days: SleepPlanDay[];
}
