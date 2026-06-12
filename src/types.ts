export enum TrackType {
  BACKEND = "backend",
  FRONTEND = "frontend",
  MOBILE = "mobile",
  ALGORITHMS_DS = "algorithms_ds",
  ENTREPRENEUR = "entrepreneur",
}

export interface RoadmapMilestone {
  id: string;
  title: string;
  description: string;
  marketSkill: string;
  projectExercise: {
    title: string;
    description: string;
    hints: string[];
    starterCode?: string;
  };
  status: "locked" | "active" | "completed";
}

export interface CareerRoadmap {
  track: TrackType;
  title: string;
  description: string;
  level: string;
  milestones: RoadmapMilestone[];
}

export interface DailyGoal {
  id: string;
  text: string;
  completed: boolean;
}

export interface UserCareerState {
  currentTrack: TrackType | null;
  experienceLevel: "beginner" | "intermediate" | "advanced";
  streak: number;
  lastProgressDate: string | null;
  completedMilestones: string[]; // List of Milestone IDs
  dailyGoals: DailyGoal[];
  distractionLogs: {
    id: string;
    time: string;
    distractionText: string;
    resolutionPlan: string[];
  }[];
}

export interface ForumComment {
  id: string;
  authorName: string;
  authorRole: "student" | "professional" | "mentor" | "ai_mowajjeh";
  content: string;
  timestamp: string;
}

export interface ForumPost {
  id: string;
  title: string;
  content: string;
  category: "career" | "algorithms" | "oop" | "entrepreneur" | "distraction";
  authorName: string;
  authorRole: "student" | "professional" | "mentor" | "ai_mowajjeh";
  votes: number;
  comments: ForumComment[];
  timestamp: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: {
    text: string;
    whyCorrect: string;
    commonPitfall: string;
  };
  category: string;
  difficulty: "junior" | "mid" | "senior";
}

export interface ProblemDecomposition {
  title: string;
  originalProblem: string;
  systemArchitecture: string; // Brief description
  modules: {
    moduleName: string;
    purpose: string;
    procedures: {
       name: string;
       type: "function" | "procedure";
       arguments: { name: string; type: string; purpose: string }[];
       returnType: string;
       pseudocode: string;
       practicalBenefit: string;
    }[];
  }[];
  integrationCode: string; // Complete runnable sample code showing the imports and connections
  oopParadigmLink?: {
    classStructure: string;
    principlesUsed: string; // e.g., Encapsulation, Polymorphism
    whyCrucial: string;
  };
  dataStructureLink?: {
    structureRecommended: string;
    justification: string;
    practicalSample: string;
  };
}

export interface DailyArticle {
  title: string;
  content: string;
  category: "market" | "clean_code" | "inspiration" | "productivity";
  readTime: string;
  timestamp: string;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "ai";
  text: string;
  timestamp: string;
}

export interface ChatSession {
  id: string;
  title: string;
  track: string;
  messages: ChatMessage[];
  timestamp: string;
}
