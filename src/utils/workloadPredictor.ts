import { Student } from '../types';
import { differenceInDays, parseISO, addWeeks } from 'date-fns';

export interface MeetingPrediction {
  student: Student;
  cadence: 'twice-weekly' | 'weekly' | 'bi-weekly' | 'monthly';
  reason: string;
  meetingsNextMonth: number;
  hoursNextMonth: number;
  priority: 'critical' | 'high' | 'normal' | 'low';
  phase: string;
}

export interface WorkloadForecast {
  thisWeek: number;
  nextWeek: number;
  week3: number;
  week4: number;
  totalNextMonth: number;
  totalHoursNextMonth: number;
  predictions: MeetingPrediction[];
  capacityWarning: boolean;
}

const MEETING_DURATION_HOURS = 1; // Assume 1 hour per meeting
const WEEKLY_CAPACITY_HOURS = 20; // Counselor's weekly capacity

// Define meeting patterns for different scenarios
function predictMeetingCadence(student: Student): MeetingPrediction {
  const today = new Date();
  
  // Senior with imminent deadlines (< 2 weeks)
  if (student.gradeLevel === 12) {
    const imminentDeadlines = student.colleges.filter(c => {
      if (c.applicationStatus === 'submitted' || c.applicationStatus === 'accepted' || 
          c.applicationStatus === 'rejected') return false;
      const deadline = parseISO(c.deadline);
      return differenceInDays(deadline, today) <= 14 && differenceInDays(deadline, today) >= 0;
    });
    
    if (imminentDeadlines.length > 0) {
      return {
        student,
        cadence: 'twice-weekly',
        reason: `${imminentDeadlines.length} app deadline(s) in next 2 weeks`,
        meetingsNextMonth: 8,
        hoursNextMonth: 8,
        priority: 'critical',
        phase: 'Application Crunch'
      };
    }
    
    // Senior with apps in progress
    const inProgressApps = student.colleges.filter(c => 
      c.applicationStatus === 'in-progress' || c.applicationStatus === 'not-started'
    );
    
    if (inProgressApps.length > 0) {
      const urgentEssays = student.essays.filter(e => e.status !== 'final');
      if (urgentEssays.length > 2) {
        return {
          student,
          cadence: 'twice-weekly',
          reason: `${urgentEssays.length} essays need work`,
          meetingsNextMonth: 8,
          hoursNextMonth: 8,
          priority: 'high',
          phase: 'Essay Season'
        };
      }
      
      return {
        student,
        cadence: 'weekly',
        reason: `${inProgressApps.length} applications in progress`,
        meetingsNextMonth: 4,
        hoursNextMonth: 4,
        priority: 'high',
        phase: 'Application Season'
      };
    }
    
    // Senior post-submission
    return {
      student,
      cadence: 'bi-weekly',
      reason: 'Post-submission check-ins',
      meetingsNextMonth: 2,
      hoursNextMonth: 2,
      priority: 'normal',
      phase: 'Waiting for Decisions'
    };
  }
  
  // Junior in summer (essay season)
  if (student.gradeLevel === 11) {
    const month = today.getMonth();
    
    // Summer months (June-August) - peak essay time
    if (month >= 5 && month <= 7) {
      const hasStartedEssays = student.essays.some(e => e.type === 'common-app');
      if (hasStartedEssays) {
        return {
          student,
          cadence: 'twice-weekly',
          reason: 'Common App essay development',
          meetingsNextMonth: 8,
          hoursNextMonth: 8,
          priority: 'high',
          phase: 'Essay Development'
        };
      }
      return {
        student,
        cadence: 'weekly',
        reason: 'Summer planning & essay brainstorming',
        meetingsNextMonth: 4,
        hoursNextMonth: 4,
        priority: 'high',
        phase: 'Summer Planning'
      };
    }
    
    // Fall - college list building, testing
    if (month >= 8 && month <= 11) {
      return {
        student,
        cadence: 'weekly',
        reason: 'College list building & test prep',
        meetingsNextMonth: 4,
        hoursNextMonth: 4,
        priority: 'normal',
        phase: 'College Research'
      };
    }
    
    // Spring - ramp up
    return {
      student,
      cadence: 'bi-weekly',
      reason: 'Junior year planning',
      meetingsNextMonth: 2,
      hoursNextMonth: 2,
      priority: 'normal',
      phase: 'Junior Planning'
    };
  }
  
  // Sophomore
  if (student.gradeLevel === 10) {
    // Summer program application season (Jan-March)
    const month = today.getMonth();
    if (month >= 0 && month <= 2) {
      const hasSummerPlans = student.summerExperiences.some(s => s.year === 10);
      if (!hasSummerPlans) {
        return {
          student,
          cadence: 'weekly',
          reason: 'Summer program applications',
          meetingsNextMonth: 4,
          hoursNextMonth: 4,
          priority: 'high',
          phase: 'Summer Apps'
        };
      }
    }
    
    return {
      student,
      cadence: 'monthly',
      reason: 'Sophomore check-ins',
      meetingsNextMonth: 1,
      hoursNextMonth: 1,
      priority: 'low',
      phase: 'Building Foundation'
    };
  }
  
  // Freshman
  return {
    student,
    cadence: 'monthly',
    reason: 'Quarterly check-ins',
    meetingsNextMonth: 1,
    hoursNextMonth: 1,
    priority: 'low',
    phase: 'Exploration'
  };
}

// Adjust predictions based on specific tasks
function adjustForTasks(prediction: MeetingPrediction): MeetingPrediction {
  const { student } = prediction;
  
  // Urgent items increase meeting frequency
  const urgentItems = student.missingItems.filter(i => !i.resolved && i.priority === 'urgent');
  if (urgentItems.length >= 2 && prediction.cadence !== 'twice-weekly') {
    return {
      ...prediction,
      cadence: prediction.cadence === 'monthly' ? 'bi-weekly' : 'weekly',
      meetingsNextMonth: prediction.meetingsNextMonth + 2,
      hoursNextMonth: prediction.hoursNextMonth + 2,
      reason: `${prediction.reason} + ${urgentItems.length} urgent items`
    };
  }
  
  // Research/project work needs more frequent meetings initially
  const hasActiveProject = student.summerExperiences.some(s => 
    s.type === 'research' && !s.outcome
  );
  if (hasActiveProject && prediction.cadence === 'monthly') {
    return {
      ...prediction,
      cadence: 'bi-weekly',
      meetingsNextMonth: 2,
      hoursNextMonth: 2,
      reason: 'Active research project'
    };
  }
  
  return prediction;
}

// Calculate weekly distribution
function distributeAcrossWeeks(predictions: MeetingPrediction[]): { thisWeek: number; nextWeek: number; week3: number; week4: number } {
  let thisWeek = 0;
  let nextWeek = 0;
  let week3 = 0;
  let week4 = 0;
  
  predictions.forEach(p => {
    switch (p.cadence) {
      case 'twice-weekly':
        thisWeek += 2;
        nextWeek += 2;
        week3 += 2;
        week4 += 2;
        break;
      case 'weekly':
        thisWeek += 1;
        nextWeek += 1;
        week3 += 1;
        week4 += 1;
        break;
      case 'bi-weekly':
        thisWeek += 0.5;
        nextWeek += 0.5;
        week3 += 0.5;
        week4 += 0.5;
        break;
      case 'monthly':
        thisWeek += 0.25;
        nextWeek += 0.25;
        week3 += 0.25;
        week4 += 0.25;
        break;
    }
  });
  
  return {
    thisWeek: Math.ceil(thisWeek),
    nextWeek: Math.ceil(nextWeek),
    week3: Math.ceil(week3),
    week4: Math.ceil(week4)
  };
}

export function calculateWorkloadForecast(students: Student[]): WorkloadForecast {
  // Get predictions for each student
  const predictions = students
    .map(student => predictMeetingCadence(student))
    .map(prediction => adjustForTasks(prediction))
    .sort((a, b) => {
      const priorityOrder = { critical: 0, high: 1, normal: 2, low: 3 };
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    });
  
  // Calculate weekly distribution
  const weeklyDistribution = distributeAcrossWeeks(predictions);
  
  // Calculate totals
  const totalNextMonth = predictions.reduce((sum, p) => sum + p.meetingsNextMonth, 0);
  const totalHoursNextMonth = predictions.reduce((sum, p) => sum + p.hoursNextMonth, 0);
  
  // Check capacity
  const avgWeeklyMeetings = totalNextMonth / 4;
  const capacityWarning = avgWeeklyMeetings > WEEKLY_CAPACITY_HOURS / MEETING_DURATION_HOURS;
  
  return {
    ...weeklyDistribution,
    totalNextMonth,
    totalHoursNextMonth,
    predictions,
    capacityWarning
  };
}

export function getCadenceLabel(cadence: MeetingPrediction['cadence']): string {
  switch (cadence) {
    case 'twice-weekly': return '2x/week';
    case 'weekly': return '1x/week';
    case 'bi-weekly': return 'Every 2 weeks';
    case 'monthly': return '1x/month';
  }
}

export function getPriorityColor(priority: MeetingPrediction['priority']): string {
  switch (priority) {
    case 'critical': return 'bg-coral text-white';
    case 'high': return 'bg-amber text-white';
    case 'normal': return 'bg-sage text-white';
    case 'low': return 'bg-stone text-white';
  }
}

