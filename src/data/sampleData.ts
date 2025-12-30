import { Student } from '../types';
import { v4 as uuidv4 } from 'uuid';

export const sampleStudents: Student[] = [
  {
    id: uuidv4(),
    firstName: 'Emma',
    lastName: 'Chen',
    email: 'emma.chen@email.com',
    phone: '(555) 123-4567',
    gradeLevel: 11,
    school: 'Lincoln High School',
    gpa: 3.92,
    weightedGpa: 4.3,
    status: 'on-track',
    hook: 'Intersection of neuroscience and art - uses scientific visualization to communicate complex brain research',
    strengths: ['Strong writer', 'Research experience', 'Leadership in Science Olympiad'],
    areasOfImprovement: ['SAT Math section', 'More humanities depth'],
    
    parents: [
      {
        id: uuidv4(),
        name: 'Linda Chen',
        email: 'linda.chen@email.com',
        phone: '(555) 123-4568',
        relationship: 'mother'
      },
      {
        id: uuidv4(),
        name: 'David Chen',
        email: 'david.chen@email.com',
        phone: '(555) 123-4569',
        relationship: 'father'
      }
    ],
    
    courses: [
      { id: uuidv4(), name: 'AP Biology', level: 'AP', grade: 'A', year: 11, subject: 'Science' },
      { id: uuidv4(), name: 'AP English Language', level: 'AP', grade: 'A-', year: 11, subject: 'English' },
      { id: uuidv4(), name: 'AP US History', level: 'AP', grade: 'A', year: 11, subject: 'History' },
      { id: uuidv4(), name: 'Honors Pre-Calculus', level: 'honors', grade: 'A-', year: 11, subject: 'Math' },
      { id: uuidv4(), name: 'AP Studio Art', level: 'AP', grade: 'A', year: 11, subject: 'Art' },
    ],
    
    testScores: [
      {
        id: uuidv4(),
        testType: 'PSAT',
        date: '2024-10-15',
        totalScore: 1380,
        sectionScores: [
          { section: 'Reading/Writing', score: 720 },
          { section: 'Math', score: 660 }
        ]
      },
      {
        id: uuidv4(),
        testType: 'SAT',
        date: '2024-08-24',
        totalScore: 1420,
        sectionScores: [
          { section: 'Reading/Writing', score: 740 },
          { section: 'Math', score: 680 }
        ]
      }
    ],
    
    activities: [
      {
        id: uuidv4(),
        name: 'Science Olympiad',
        category: 'club',
        startYear: 9,
        hoursPerWeek: 8,
        weeksPerYear: 36,
        description: 'Compete in Disease Detectives and Anatomy events',
        achievements: ['3rd place State - Disease Detectives', 'Regional Champion'],
        leadershipRole: 'Co-Captain',
        leadershipYear: 11
      },
      {
        id: uuidv4(),
        name: 'Art Club',
        category: 'arts',
        startYear: 9,
        hoursPerWeek: 4,
        weeksPerYear: 32,
        description: 'Create scientific illustrations and lead workshops on combining art with science communication',
        leadershipRole: 'President',
        leadershipYear: 11
      },
      {
        id: uuidv4(),
        name: 'Hospital Volunteer',
        category: 'volunteer',
        startYear: 10,
        hoursPerWeek: 4,
        weeksPerYear: 40,
        description: 'Patient support and art therapy assistance in pediatric ward',
        achievements: ['200+ hours logged', 'Started art therapy program']
      }
    ],
    
    summerExperiences: [
      {
        id: uuidv4(),
        year: 10,
        type: 'program',
        name: 'Stanford Pre-Collegiate Summer Institutes',
        organization: 'Stanford University',
        description: 'Neuroscience and Behavior program - 3 weeks residential',
        skills: ['Research methods', 'Lab techniques', 'Scientific writing'],
        outcome: 'Created research poster on memory formation'
      },
      {
        id: uuidv4(),
        year: 11,
        type: 'research',
        name: 'Brain Imaging Lab Internship',
        organization: 'State University Medical School',
        description: 'Worked with Dr. Martinez on visualizing fMRI data for public education',
        skills: ['Python', 'Data visualization', 'Scientific communication'],
        outcome: 'Co-authored educational materials used by museum'
      }
    ],
    
    teacherRelationships: [
      {
        id: uuidv4(),
        name: 'Dr. Sarah Williams',
        subject: 'AP Biology',
        yearsKnown: 2,
        relationship: 'exceptional',
        recRequested: true,
        recReceived: false,
        notes: 'Worked together on independent study project. Says Emma is top 5 student in 20 years'
      },
      {
        id: uuidv4(),
        name: 'Mr. James Rodriguez',
        subject: 'AP English',
        yearsKnown: 1,
        relationship: 'strong',
        recRequested: true,
        recReceived: false,
        notes: 'Loves her analytical writing and creative connections'
      }
    ],
    
    essays: [
      {
        id: uuidv4(),
        type: 'common-app',
        prompt: 'Personal Statement',
        status: 'revising',
        wordCount: 580,
        lastEdited: '2024-12-20'
      },
      {
        id: uuidv4(),
        type: 'supplement',
        school: 'Duke University',
        prompt: 'Why Duke?',
        status: 'drafting',
        wordCount: 200,
        dueDate: '2025-01-02'
      }
    ],
    
    colleges: [
      {
        id: uuidv4(),
        name: 'Duke University',
        applicationStatus: 'in-progress',
        deadline: '2025-01-02',
        applicationType: 'RD',
        essays: []
      },
      {
        id: uuidv4(),
        name: 'Northwestern University',
        applicationStatus: 'submitted',
        deadline: '2024-11-01',
        applicationType: 'ED',
        essays: [],
        notes: 'Submitted ED, waiting for decision mid-December'
      },
      {
        id: uuidv4(),
        name: 'University of Michigan',
        applicationStatus: 'in-progress',
        deadline: '2025-02-01',
        applicationType: 'RD',
        essays: []
      }
    ],
    
    communications: [
      {
        id: uuidv4(),
        type: 'meeting',
        date: '2024-12-18',
        subject: 'Essay Review Session',
        summary: 'Reviewed Common App draft - strong opening, needs tighter conclusion. Discussed Duke supplement strategy.',
        direction: 'outbound',
        participants: ['Emma Chen'],
        followUpNeeded: true,
        followUpDate: '2024-12-28',
        tags: ['essays', 'college-apps']
      },
      {
        id: uuidv4(),
        type: 'email',
        date: '2024-12-15',
        subject: 'Application Timeline Update',
        summary: 'Sent parents updated timeline for RD applications. Reminded about financial aid deadlines.',
        direction: 'outbound',
        participants: ['Linda Chen', 'David Chen'],
        tags: ['parents', 'deadlines']
      },
      {
        id: uuidv4(),
        type: 'phone',
        date: '2024-12-10',
        subject: 'Northwestern ED Check-in',
        summary: 'Linda called to ask about ED decision timeline. Reassured about strong application.',
        direction: 'inbound',
        participants: ['Linda Chen'],
        tags: ['parents', 'college-apps']
      }
    ],
    
    missingItems: [
      {
        id: uuidv4(),
        category: 'essay',
        item: 'Duke "Why Duke" supplement - needs final revision',
        priority: 'high',
        dueDate: '2024-12-30',
        resolved: false
      },
      {
        id: uuidv4(),
        category: 'recommendation',
        item: 'Dr. Williams rec letter - submitted to Common App',
        priority: 'medium',
        dueDate: '2024-12-20',
        resolved: false,
        notes: 'Follow up if not submitted by Friday'
      },
      {
        id: uuidv4(),
        category: 'testing',
        item: 'Consider SAT retake for higher Math score (currently 680)',
        priority: 'low',
        resolved: false,
        notes: 'Discuss after ED decision'
      }
    ],
    
    yearProgress: [
      {
        grade: 9,
        academicGoals: [
          { goal: 'Maintain 3.8+ GPA', completed: true },
          { goal: 'Take Honors Biology', completed: true }
        ],
        activityGoals: [
          { goal: 'Join Science Olympiad', completed: true },
          { goal: 'Explore art and science clubs', completed: true }
        ],
        summerGoals: [
          { goal: 'Art intensive or science camp', completed: true }
        ],
        testingGoals: []
      },
      {
        grade: 10,
        academicGoals: [
          { goal: 'Increase to 3 honors/AP courses', completed: true },
          { goal: 'Maintain GPA while increasing rigor', completed: true }
        ],
        activityGoals: [
          { goal: 'Leadership role in Art Club', completed: true },
          { goal: 'Start hospital volunteering', completed: true }
        ],
        summerGoals: [
          { goal: 'Academic program in neuroscience', completed: true }
        ],
        testingGoals: [
          { goal: 'Take PSAT', completed: true },
          { goal: 'Begin SAT prep', completed: true }
        ]
      },
      {
        grade: 11,
        academicGoals: [
          { goal: 'Take 5 AP courses', completed: true },
          { goal: 'Score 4-5 on AP exams', completed: false }
        ],
        activityGoals: [
          { goal: 'Science Olympiad Co-Captain', completed: true },
          { goal: 'Art Club President', completed: true }
        ],
        summerGoals: [
          { goal: 'Research experience in target field', completed: true }
        ],
        testingGoals: [
          { goal: 'SAT 1450+', completed: false },
          { goal: 'First SAT August', completed: true }
        ],
        notes: 'Strong junior year so far. Focus on SAT math improvement.'
      }
    ],
    
    resume: {
      objective: 'Aspiring neuroscientist and scientific communicator seeking to bridge complex research with public understanding through visual storytelling',
      education: {
        school: 'Lincoln High School',
        gpa: '3.92 UW / 4.3 W',
        expectedGraduation: 'June 2026',
        relevantCoursework: ['AP Biology', 'AP Chemistry', 'AP Studio Art', 'Honors Anatomy']
      },
      activities: [],
      awards: [
        'Science Olympiad State 3rd Place - Disease Detectives (2024)',
        'AP Scholar with Distinction (2024)',
        'School Art Show - Best Scientific Illustration (2023, 2024)'
      ],
      skills: ['Scientific illustration', 'Python (data visualization)', 'Adobe Creative Suite', 'Lab techniques', 'Public speaking']
    },
    
    createdAt: '2024-08-15',
    updatedAt: '2024-12-20',
    nextMeeting: '2024-12-28',
    lastTouchpoint: '2024-12-18',
    notes: 'Strong applicant for top neuroscience programs. Hook is well-developed around science + art intersection. ED decision from Northwestern expected mid-December.'
  },
  
  {
    id: uuidv4(),
    firstName: 'Marcus',
    lastName: 'Thompson',
    email: 'marcus.t@email.com',
    phone: '(555) 234-5678',
    gradeLevel: 12,
    school: 'Washington Academy',
    gpa: 3.78,
    weightedGpa: 4.1,
    status: 'needs-attention',
    hook: 'Community organizing and social entrepreneurship - founded nonprofit connecting local businesses with underserved schools',
    strengths: ['Natural leader', 'Strong speaker', 'Community impact'],
    areasOfImprovement: ['Written communication', 'Time management', 'Test scores'],
    
    parents: [
      {
        id: uuidv4(),
        name: 'Patricia Thompson',
        email: 'p.thompson@email.com',
        phone: '(555) 234-5679',
        relationship: 'mother'
      }
    ],
    
    courses: [
      { id: uuidv4(), name: 'AP Government', level: 'AP', grade: 'A', year: 12, subject: 'Social Studies' },
      { id: uuidv4(), name: 'AP Economics', level: 'AP', grade: 'B+', year: 12, subject: 'Social Studies' },
      { id: uuidv4(), name: 'AP Literature', level: 'AP', grade: 'B', year: 12, subject: 'English' },
      { id: uuidv4(), name: 'Calculus', level: 'honors', grade: 'B+', year: 12, subject: 'Math' },
    ],
    
    testScores: [
      {
        id: uuidv4(),
        testType: 'SAT',
        date: '2024-10-05',
        totalScore: 1280,
        sectionScores: [
          { section: 'Reading/Writing', score: 680 },
          { section: 'Math', score: 600 }
        ]
      }
    ],
    
    activities: [
      {
        id: uuidv4(),
        name: 'Community Bridge Foundation',
        category: 'volunteer',
        startYear: 10,
        hoursPerWeek: 15,
        weeksPerYear: 50,
        description: 'Founded nonprofit connecting 12 local businesses with 5 Title I schools for mentorship and resources',
        achievements: ['Raised $25,000 in first year', '150+ students served', 'Featured in local news'],
        leadershipRole: 'Founder & Executive Director',
        leadershipYear: 10
      },
      {
        id: uuidv4(),
        name: 'Student Government',
        category: 'club',
        startYear: 9,
        hoursPerWeek: 5,
        weeksPerYear: 36,
        description: 'Advocated for student needs and organized school-wide events',
        leadershipRole: 'Student Body President',
        leadershipYear: 12
      },
      {
        id: uuidv4(),
        name: 'Varsity Basketball',
        category: 'sport',
        startYear: 9,
        endYear: 12,
        hoursPerWeek: 15,
        weeksPerYear: 24,
        description: 'Point guard, team leader',
        leadershipRole: 'Team Captain',
        leadershipYear: 12
      }
    ],
    
    summerExperiences: [
      {
        id: uuidv4(),
        year: 11,
        type: 'internship',
        name: "City Council Intern - District 5",
        organization: 'City Government',
        description: 'Assisted with constituent services and community outreach programs',
        skills: ['Policy research', 'Community engagement', 'Data analysis'],
        outcome: 'Helped launch youth advisory board'
      }
    ],
    
    teacherRelationships: [
      {
        id: uuidv4(),
        name: 'Ms. Angela Davis',
        subject: 'AP Government',
        yearsKnown: 1,
        relationship: 'strong',
        recRequested: true,
        recReceived: true,
        notes: 'Speaks highly of his civic engagement and class discussions'
      },
      {
        id: uuidv4(),
        name: 'Mr. Kevin O\'Brien',
        subject: 'US History',
        yearsKnown: 2,
        relationship: 'strong',
        recRequested: true,
        recReceived: true,
        notes: 'Had him for APUSH last year'
      }
    ],
    
    essays: [
      {
        id: uuidv4(),
        type: 'common-app',
        prompt: 'Personal Statement',
        status: 'final',
        wordCount: 645,
        lastEdited: '2024-12-01'
      },
      {
        id: uuidv4(),
        type: 'supplement',
        school: 'Georgetown University',
        prompt: 'Community Essay',
        status: 'revising',
        wordCount: 480,
        dueDate: '2025-01-10'
      }
    ],
    
    colleges: [
      {
        id: uuidv4(),
        name: 'Georgetown University',
        applicationStatus: 'in-progress',
        deadline: '2025-01-10',
        applicationType: 'RD',
        essays: []
      },
      {
        id: uuidv4(),
        name: 'Howard University',
        applicationStatus: 'submitted',
        deadline: '2024-11-15',
        applicationType: 'EA',
        essays: [],
        notes: 'EA submitted, awaiting decision'
      },
      {
        id: uuidv4(),
        name: 'University of Virginia',
        applicationStatus: 'in-progress',
        deadline: '2025-01-05',
        applicationType: 'RD',
        essays: []
      },
      {
        id: uuidv4(),
        name: 'American University',
        applicationStatus: 'submitted',
        deadline: '2024-11-15',
        applicationType: 'EA',
        essays: []
      }
    ],
    
    communications: [
      {
        id: uuidv4(),
        type: 'meeting',
        date: '2024-12-22',
        subject: 'Georgetown Essay Workshop',
        summary: 'Worked on community essay - good content but needs tightening. Struggling with word limit.',
        direction: 'outbound',
        participants: ['Marcus Thompson'],
        followUpNeeded: true,
        followUpDate: '2024-12-26',
        tags: ['essays']
      },
      {
        id: uuidv4(),
        type: 'email',
        date: '2024-12-20',
        subject: 'Deadline Reminder',
        summary: 'Sent reminder about UVA Jan 5 deadline. Need to prioritize this week.',
        direction: 'outbound',
        participants: ['Marcus Thompson', 'Patricia Thompson'],
        tags: ['deadlines']
      },
      {
        id: uuidv4(),
        type: 'phone',
        date: '2024-12-15',
        subject: 'Financial Aid Questions',
        summary: 'Mom called with questions about CSS Profile and FAFSA. Walked through process.',
        direction: 'inbound',
        participants: ['Patricia Thompson'],
        tags: ['financial-aid', 'parents']
      }
    ],
    
    missingItems: [
      {
        id: uuidv4(),
        category: 'essay',
        item: 'Georgetown community essay - over word limit, needs cutting',
        priority: 'urgent',
        dueDate: '2025-01-08',
        resolved: false
      },
      {
        id: uuidv4(),
        category: 'application',
        item: 'UVA application - supplements not started',
        priority: 'urgent',
        dueDate: '2025-01-03',
        resolved: false,
        notes: 'Need to prioritize this week!'
      },
      {
        id: uuidv4(),
        category: 'application',
        item: 'CSS Profile for Georgetown',
        priority: 'high',
        dueDate: '2025-01-10',
        resolved: false
      }
    ],
    
    yearProgress: [
      {
        grade: 12,
        academicGoals: [
          { goal: 'Maintain GPA above 3.7', completed: false },
          { goal: 'Strong first semester grades', completed: false }
        ],
        activityGoals: [
          { goal: 'Student Body President', completed: true },
          { goal: 'Basketball Captain', completed: true },
          { goal: 'Expand nonprofit reach', completed: true }
        ],
        summerGoals: [],
        testingGoals: [
          { goal: 'Consider SAT retake', completed: false }
        ],
        notes: 'Focus on finishing applications strong. SAT score is limiting factor for some reaches.'
      }
    ],
    
    resume: {
      objective: 'Community leader and social entrepreneur dedicated to creating equitable educational opportunities',
      education: {
        school: 'Washington Academy',
        gpa: '3.78 UW / 4.1 W',
        expectedGraduation: 'June 2025',
        relevantCoursework: ['AP Government', 'AP Economics', 'AP Literature']
      },
      activities: [],
      awards: [
        'Jefferson Award for Public Service (2024)',
        'Student Government Association Outstanding Leader (2024)',
        'City Youth Leadership Award (2023)'
      ],
      skills: ['Public speaking', 'Event planning', 'Fundraising', 'Team leadership', 'Community organizing']
    },
    
    createdAt: '2024-06-01',
    updatedAt: '2024-12-22',
    nextMeeting: '2024-12-26',
    lastTouchpoint: '2024-12-22',
    notes: 'Strong community impact story but running behind on RD applications. Need to prioritize UVA this week. Test scores are a weakness - applying test-optional where possible.'
  },
  
  {
    id: uuidv4(),
    firstName: 'Sophia',
    lastName: 'Rodriguez',
    email: 'sophia.r@email.com',
    phone: '(555) 345-6789',
    gradeLevel: 10,
    school: 'Riverside High School',
    gpa: 3.95,
    weightedGpa: 4.2,
    status: 'on-track',
    hook: 'Environmental science meets policy - focused on sustainable urban planning and climate advocacy',
    strengths: ['Excellent researcher', 'Multilingual (Spanish/English)', 'Strong STEM foundation'],
    areasOfImprovement: ['Public speaking', 'Building teacher relationships'],
    
    parents: [
      {
        id: uuidv4(),
        name: 'Maria Rodriguez',
        email: 'maria.rodriguez@email.com',
        phone: '(555) 345-6780',
        relationship: 'mother'
      },
      {
        id: uuidv4(),
        name: 'Carlos Rodriguez',
        email: 'carlos.rodriguez@email.com',
        phone: '(555) 345-6781',
        relationship: 'father'
      }
    ],
    
    courses: [
      { id: uuidv4(), name: 'Honors Chemistry', level: 'honors', grade: 'A', year: 10, subject: 'Science' },
      { id: uuidv4(), name: 'AP World History', level: 'AP', grade: 'A', year: 10, subject: 'History' },
      { id: uuidv4(), name: 'Honors English 10', level: 'honors', grade: 'A', year: 10, subject: 'English' },
      { id: uuidv4(), name: 'Algebra 2/Trig Honors', level: 'honors', grade: 'A-', year: 10, subject: 'Math' },
      { id: uuidv4(), name: 'AP Spanish Language', level: 'AP', grade: 'A', year: 10, subject: 'Language' },
    ],
    
    testScores: [
      {
        id: uuidv4(),
        testType: 'PSAT',
        date: '2024-10-15',
        totalScore: 1240,
        sectionScores: [
          { section: 'Reading/Writing', score: 640 },
          { section: 'Math', score: 600 }
        ]
      }
    ],
    
    activities: [
      {
        id: uuidv4(),
        name: 'Environmental Club',
        category: 'club',
        startYear: 9,
        hoursPerWeek: 4,
        weeksPerYear: 36,
        description: 'Led campus sustainability audit and recycling program expansion',
        achievements: ['Reduced school waste by 20%'],
        leadershipRole: 'Vice President',
        leadershipYear: 10
      },
      {
        id: uuidv4(),
        name: 'Model UN',
        category: 'club',
        startYear: 9,
        hoursPerWeek: 3,
        weeksPerYear: 30,
        description: 'Focus on environmental policy committees',
        achievements: ['Best Delegate - Regional Conference']
      },
      {
        id: uuidv4(),
        name: 'Girls Who Code',
        category: 'club',
        startYear: 10,
        hoursPerWeek: 2,
        weeksPerYear: 32,
        description: 'Learning Python for data analysis and environmental modeling'
      }
    ],
    
    summerExperiences: [
      {
        id: uuidv4(),
        year: 9,
        type: 'program',
        name: 'Local Nature Center Volunteer',
        organization: 'Riverside Nature Center',
        description: 'Led guided tours and helped with habitat restoration projects',
        outcome: '80 hours of environmental education experience'
      }
    ],
    
    teacherRelationships: [
      {
        id: uuidv4(),
        name: 'Ms. Elena Vasquez',
        subject: 'AP Spanish',
        yearsKnown: 2,
        relationship: 'developing',
        notes: 'Building relationship - should visit office hours more'
      },
      {
        id: uuidv4(),
        name: 'Mr. Tom Harris',
        subject: 'Honors Chemistry',
        yearsKnown: 1,
        relationship: 'developing',
        notes: 'Interested in environmental chemistry - potential rec writer'
      }
    ],
    
    essays: [],
    
    colleges: [],
    
    communications: [
      {
        id: uuidv4(),
        type: 'meeting',
        date: '2024-12-10',
        subject: 'Sophomore Planning Session',
        summary: 'Discussed summer plans - looking at environmental science programs. Talked about increasing rigor for junior year.',
        direction: 'outbound',
        participants: ['Sophia Rodriguez', 'Maria Rodriguez'],
        tags: ['planning', 'summer']
      },
      {
        id: uuidv4(),
        type: 'email',
        date: '2024-11-20',
        subject: 'Summer Program Recommendations',
        summary: 'Sent list of environmental science summer programs including NSLC, local university offerings, and research opportunities.',
        direction: 'outbound',
        participants: ['Sophia Rodriguez', 'Maria Rodriguez', 'Carlos Rodriguez'],
        tags: ['summer', 'programs']
      }
    ],
    
    missingItems: [
      {
        id: uuidv4(),
        category: 'summer',
        item: 'Research and apply to summer 2025 environmental programs',
        priority: 'medium',
        dueDate: '2025-02-15',
        resolved: false,
        notes: 'Most deadlines are Jan-March'
      },
      {
        id: uuidv4(),
        category: 'activity',
        item: 'Deepen teacher relationships - schedule office hours visits',
        priority: 'medium',
        resolved: false
      },
      {
        id: uuidv4(),
        category: 'testing',
        item: 'Begin SAT prep this summer',
        priority: 'low',
        resolved: false
      }
    ],
    
    yearProgress: [
      {
        grade: 9,
        academicGoals: [
          { goal: 'Strong foundation - 3.8+ GPA', completed: true },
          { goal: 'Take honors classes in strengths', completed: true }
        ],
        activityGoals: [
          { goal: 'Join Environmental Club', completed: true },
          { goal: 'Try Model UN', completed: true }
        ],
        summerGoals: [
          { goal: 'Environmental volunteer experience', completed: true }
        ],
        testingGoals: []
      },
      {
        grade: 10,
        academicGoals: [
          { goal: 'Add 2 AP courses', completed: true },
          { goal: 'Maintain high GPA', completed: false }
        ],
        activityGoals: [
          { goal: 'Environmental Club leadership', completed: true },
          { goal: 'Add coding/tech skills', completed: true }
        ],
        summerGoals: [
          { goal: 'Environmental science program or research', completed: false }
        ],
        testingGoals: [
          { goal: 'Take PSAT', completed: true }
        ],
        notes: 'On track - focus on teacher relationships and summer planning'
      }
    ],
    
    createdAt: '2024-09-01',
    updatedAt: '2024-12-10',
    nextMeeting: '2025-01-15',
    lastTouchpoint: '2024-12-10',
    notes: 'Excellent sophomore trajectory. Environmental focus is clear. Priority: secure strong summer experience and begin building teacher relationships for future recs.'
  },
  
  {
    id: uuidv4(),
    firstName: 'James',
    lastName: 'Kim',
    email: 'james.kim@email.com',
    phone: '(555) 456-7890',
    gradeLevel: 9,
    school: 'Central High School',
    gpa: 3.85,
    status: 'on-track',
    hook: 'Early exploration phase - showing interests in robotics and business',
    strengths: ['Quick learner', 'Good with technology', 'Friendly/personable'],
    areasOfImprovement: ['Time management', 'Finding core passion'],
    
    parents: [
      {
        id: uuidv4(),
        name: 'Susan Kim',
        email: 'susan.kim@email.com',
        phone: '(555) 456-7891',
        relationship: 'mother'
      }
    ],
    
    courses: [
      { id: uuidv4(), name: 'Honors Biology', level: 'honors', grade: 'A-', year: 9, subject: 'Science' },
      { id: uuidv4(), name: 'Algebra 1', level: 'regular', grade: 'A', year: 9, subject: 'Math' },
      { id: uuidv4(), name: 'English 9', level: 'regular', grade: 'B+', year: 9, subject: 'English' },
      { id: uuidv4(), name: 'World Geography', level: 'regular', grade: 'A', year: 9, subject: 'Social Studies' },
    ],
    
    testScores: [],
    
    activities: [
      {
        id: uuidv4(),
        name: 'Robotics Club',
        category: 'club',
        startYear: 9,
        hoursPerWeek: 4,
        weeksPerYear: 30,
        description: 'Learning fundamentals of robotics and programming'
      },
      {
        id: uuidv4(),
        name: 'DECA',
        category: 'club',
        startYear: 9,
        hoursPerWeek: 2,
        weeksPerYear: 28,
        description: 'Business and entrepreneurship competitions'
      },
      {
        id: uuidv4(),
        name: 'JV Tennis',
        category: 'sport',
        startYear: 9,
        hoursPerWeek: 10,
        weeksPerYear: 12,
        description: 'Spring season player'
      }
    ],
    
    summerExperiences: [],
    
    teacherRelationships: [],
    
    essays: [],
    
    colleges: [],
    
    communications: [
      {
        id: uuidv4(),
        type: 'meeting',
        date: '2024-11-15',
        subject: 'Initial Consultation',
        summary: 'Met with James and mom for initial planning. Discussed freshman year priorities - grades and exploration. Robotics and DECA are good starting points.',
        direction: 'outbound',
        participants: ['James Kim', 'Susan Kim'],
        tags: ['onboarding', 'planning']
      }
    ],
    
    missingItems: [
      {
        id: uuidv4(),
        category: 'activity',
        item: 'Try 1-2 more activities to find interests',
        priority: 'low',
        resolved: false
      },
      {
        id: uuidv4(),
        category: 'summer',
        item: 'Plan exploratory summer experience',
        priority: 'low',
        dueDate: '2025-04-01',
        resolved: false
      }
    ],
    
    yearProgress: [
      {
        grade: 9,
        academicGoals: [
          { goal: 'Achieve 3.8+ GPA', completed: false },
          { goal: 'Build strong study habits', completed: false }
        ],
        activityGoals: [
          { goal: 'Try 3-4 different activities', completed: true },
          { goal: 'Find 1-2 that really click', completed: false }
        ],
        summerGoals: [
          { goal: 'Exploratory camp or program', completed: false }
        ],
        testingGoals: [],
        notes: 'First semester going well. Keep exploring!'
      }
    ],
    
    createdAt: '2024-11-15',
    updatedAt: '2024-11-15',
    nextMeeting: '2025-02-01',
    lastTouchpoint: '2024-11-15',
    notes: 'New freshman student. Good start - exploring robotics and business. Focus on grades and finding what sticks.'
  }
];

