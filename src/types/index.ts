export type GradeLevel = 9 | 10 | 11 | 12;

export type StudentStatus = 'on-track' | 'needs-attention' | 'urgent' | 'completed';

export type CommunicationType = 'email' | 'phone' | 'meeting' | 'note' | 'text';

export type ApplicationStatus = 'not-started' | 'in-progress' | 'submitted' | 'accepted' | 'rejected' | 'waitlisted' | 'deferred';

export interface Parent {
  id: string;
  name: string;
  email: string;
  phone?: string;
  relationship: 'mother' | 'father' | 'guardian' | 'other';
}

export interface Communication {
  id: string;
  type: CommunicationType;
  date: string;
  subject: string;
  summary: string;
  fullContent?: string;
  direction: 'inbound' | 'outbound';
  participants: string[]; // student name, parent name, etc.
  followUpNeeded?: boolean;
  followUpDate?: string;
  tags?: string[];
}

export interface Activity {
  id: string;
  name: string;
  category: 'club' | 'sport' | 'volunteer' | 'work' | 'research' | 'arts' | 'other';
  startYear: number;
  endYear?: number;
  hoursPerWeek: number;
  weeksPerYear: number;
  description: string;
  achievements?: string[];
  leadershipRole?: string;
  leadershipYear?: number;
}

export interface TestScore {
  id: string;
  testType: 'SAT' | 'ACT' | 'AP' | 'SAT-Subject' | 'PSAT';
  date: string;
  totalScore?: number;
  sectionScores: {
    section: string;
    score: number;
  }[];
  subject?: string; // For AP/Subject tests
}

export interface Course {
  id: string;
  name: string;
  level: 'regular' | 'honors' | 'AP' | 'IB' | 'dual-enrollment';
  grade: string;
  year: number;
  semester?: 'fall' | 'spring' | 'full-year';
  subject: string;
}

export interface TeacherRelationship {
  id: string;
  name: string;
  subject: string;
  yearsKnown: number;
  relationship: 'weak' | 'developing' | 'strong' | 'exceptional';
  recRequested?: boolean;
  recReceived?: boolean;
  notes?: string;
}

export interface Essay {
  id: string;
  type: 'common-app' | 'supplement' | 'scholarship';
  school?: string;
  prompt: string;
  status: 'not-started' | 'brainstorming' | 'drafting' | 'revising' | 'final';
  wordCount?: number;
  dueDate?: string;
  lastEdited?: string;
}

export interface College {
  id: string;
  name: string;
  applicationStatus: ApplicationStatus;
  deadline: string;
  applicationType: 'ED' | 'ED2' | 'EA' | 'REA' | 'RD';
  essays: Essay[];
  notes?: string;
  portalCredentials?: string;
  financialAidStatus?: string;
}

export interface SummerExperience {
  id: string;
  year: number;
  type: 'program' | 'internship' | 'research' | 'job' | 'volunteer' | 'travel' | 'other';
  name: string;
  organization?: string;
  description: string;
  skills?: string[];
  outcome?: string;
}

export interface Resume {
  objective?: string;
  education: {
    school: string;
    gpa?: string;
    expectedGraduation: string;
    relevantCoursework?: string[];
  };
  activities: Activity[];
  awards?: string[];
  skills?: string[];
  workExperience?: {
    title: string;
    organization: string;
    dates: string;
    description: string;
  }[];
}

export interface MissingItem {
  id: string;
  category: 'academic' | 'testing' | 'activity' | 'essay' | 'recommendation' | 'application' | 'summer' | 'other';
  item: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  dueDate?: string;
  notes?: string;
  resolved: boolean;
}

export interface YearProgress {
  grade: GradeLevel;
  academicGoals: { goal: string; completed: boolean }[];
  activityGoals: { goal: string; completed: boolean }[];
  summerGoals: { goal: string; completed: boolean }[];
  testingGoals: { goal: string; completed: boolean }[];
  notes?: string;
}

export interface Student {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  gradeLevel: GradeLevel;
  school: string;
  gpa?: number;
  weightedGpa?: number;
  status: StudentStatus;
  avatar?: string;
  
  // Family
  parents: Parent[];
  
  // Academic
  courses: Course[];
  testScores: TestScore[];
  
  // Activities
  activities: Activity[];
  summerExperiences: SummerExperience[];
  
  // College prep
  teacherRelationships: TeacherRelationship[];
  essays: Essay[];
  colleges: College[];
  
  // Tracking
  communications: Communication[];
  missingItems: MissingItem[];
  yearProgress: YearProgress[];
  resume?: Resume;
  
  // Narrative
  hook?: string;
  strengths?: string[];
  areasOfImprovement?: string[];
  
  // Metadata
  createdAt: string;
  updatedAt: string;
  nextMeeting?: string;
  lastTouchpoint?: string;
  notes?: string;
}

export interface DashboardStats {
  totalStudents: number;
  needsAttention: number;
  upcomingDeadlines: number;
  pendingFollowUps: number;
}

export interface FilterOptions {
  grade?: GradeLevel;
  status?: StudentStatus;
  searchTerm?: string;
}

