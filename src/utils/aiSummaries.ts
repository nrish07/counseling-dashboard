import { Student, Communication } from '../types';
import { differenceInDays, parseISO, format } from 'date-fns';

export interface SessionPrep {
  lastMeetingSummary: string | null;
  lastMeetingDate: string | null;
  keyPointsFromLast: string[];
  whatToCovertToday: string[];
  talkingPoints: string[];
  studentWins: string[];
  areasToAddress: string[];
}

export interface ParentEmail {
  subject: string;
  body: string;
  reason: 'scheduled-checkin' | 'milestone' | 'urgent';
  daysSinceLastContact: number;
  milestone?: string;
}

// Generate session prep summary
export function generateSessionPrep(student: Student): SessionPrep {
  const today = new Date();
  
  // Find last meeting
  const lastMeeting = student.communications
    .filter(c => c.type === 'meeting')
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0];
  
  // Key points from last meeting
  const keyPointsFromLast: string[] = [];
  if (lastMeeting) {
    // Extract action items mentioned
    const summary = lastMeeting.summary.toLowerCase();
    if (summary.includes('essay')) keyPointsFromLast.push('Discussed essay progress');
    if (summary.includes('application')) keyPointsFromLast.push('Reviewed applications');
    if (summary.includes('test') || summary.includes('sat') || summary.includes('act')) {
      keyPointsFromLast.push('Talked about testing strategy');
    }
    if (summary.includes('college list')) keyPointsFromLast.push('Worked on college list');
    if (lastMeeting.followUpNeeded) {
      keyPointsFromLast.push(`Follow-up needed: ${lastMeeting.subject}`);
    }
  }
  
  // What to cover today based on current state
  const whatToCover: string[] = [];
  const talkingPoints: string[] = [];
  
  // Urgent items first
  const urgentItems = student.missingItems.filter(i => !i.resolved && i.priority === 'urgent');
  urgentItems.forEach(item => {
    whatToCover.push(item.item);
    talkingPoints.push(`⚠️ URGENT: ${item.item}`);
  });
  
  // High priority items
  const highItems = student.missingItems.filter(i => !i.resolved && i.priority === 'high');
  highItems.slice(0, 2).forEach(item => {
    if (!whatToCover.includes(item.item)) {
      whatToCover.push(item.item);
    }
  });
  
  // Grade-specific focus
  if (student.gradeLevel === 12) {
    // Upcoming deadlines
    const upcomingDeadlines = student.colleges
      .filter(c => c.applicationStatus === 'in-progress' || c.applicationStatus === 'not-started')
      .filter(c => differenceInDays(parseISO(c.deadline), today) <= 21)
      .sort((a, b) => parseISO(a.deadline).getTime() - parseISO(b.deadline).getTime());
    
    if (upcomingDeadlines.length > 0) {
      whatToCover.push(`Review ${upcomingDeadlines[0].name} deadline (${format(parseISO(upcomingDeadlines[0].deadline), 'MMM d')})`);
      talkingPoints.push(`📅 ${upcomingDeadlines[0].name} due ${format(parseISO(upcomingDeadlines[0].deadline), 'MMMM d')}`);
    }
    
    // Essays in progress
    const pendingEssays = student.essays.filter(e => e.status !== 'final');
    if (pendingEssays.length > 0) {
      const essay = pendingEssays[0];
      whatToCover.push(`Work on ${essay.school || 'Common App'} essay (currently ${essay.status})`);
      talkingPoints.push(`📝 ${essay.school || 'Common App'} essay is in ${essay.status} stage`);
    }
    
    // Rec letters
    const pendingRecs = student.teacherRelationships.filter(t => t.recRequested && !t.recReceived);
    if (pendingRecs.length > 0) {
      talkingPoints.push(`📨 Still waiting on ${pendingRecs.length} recommendation letter(s)`);
    }
  } else if (student.gradeLevel === 11) {
    // Junior year focus
    if (student.testScores.filter(t => t.testType === 'SAT' || t.testType === 'ACT').length === 0) {
      whatToCover.push('Discuss SAT/ACT timeline and prep plan');
      talkingPoints.push('🎯 No official SAT/ACT yet - discuss testing strategy');
    }
    
    if (student.colleges.length === 0) {
      whatToCover.push('Start building initial college list');
      talkingPoints.push('🏫 Time to start researching colleges');
    }
    
    if (student.essays.length === 0) {
      const month = today.getMonth();
      if (month >= 5) { // June onwards
        whatToCover.push('Begin Common App essay brainstorming');
        talkingPoints.push('✍️ Summer is ideal for essay brainstorming');
      }
    }
  } else if (student.gradeLevel === 10) {
    // Sophomore focus
    const month = today.getMonth();
    if (month >= 11 || month <= 2) { // Dec-March
      whatToCover.push('Review summer program options');
      talkingPoints.push('☀️ Summer program application season');
    }
    
    if (student.activities.length < 3) {
      talkingPoints.push('🎭 Explore more extracurricular options');
    }
  }
  
  // Student wins (positive things to mention)
  const studentWins: string[] = [];
  
  // Recent completed items
  const recentCompleted = student.missingItems
    .filter(i => i.resolved)
    .slice(0, 2);
  recentCompleted.forEach(item => {
    studentWins.push(`Completed: ${item.item}`);
  });
  
  // Good grades
  if (student.gpa && student.gpa >= 3.8) {
    studentWins.push(`Strong GPA: ${student.gpa}`);
  }
  
  // Leadership roles
  const leadershipRoles = student.activities.filter(a => a.leadershipRole);
  if (leadershipRoles.length > 0) {
    studentWins.push(`Leadership in ${leadershipRoles[0].name}`);
  }
  
  // Submitted apps
  const submittedApps = student.colleges.filter(c => c.applicationStatus === 'submitted');
  if (submittedApps.length > 0) {
    studentWins.push(`${submittedApps.length} application(s) submitted`);
  }
  
  // Areas to address
  const areasToAddress: string[] = [];
  
  if (student.status === 'needs-attention' || student.status === 'urgent') {
    areasToAddress.push('Overall progress needs attention');
  }
  
  student.areasOfImprovement?.forEach(area => {
    areasToAddress.push(area);
  });
  
  return {
    lastMeetingSummary: lastMeeting?.summary || null,
    lastMeetingDate: lastMeeting?.date || null,
    keyPointsFromLast: keyPointsFromLast.slice(0, 3),
    whatToCovertToday: whatToCover.slice(0, 4),
    talkingPoints: talkingPoints.slice(0, 5),
    studentWins: studentWins.slice(0, 3),
    areasToAddress: areasToAddress.slice(0, 3)
  };
}

// Check if parent email is due
export function isParentEmailDue(student: Student): { isDue: boolean; reason: 'scheduled-checkin' | 'milestone' | null; milestone?: string } {
  const today = new Date();
  
  // Find last parent communication
  const parentNames = student.parents.map(p => p.name.toLowerCase());
  const lastParentComm = student.communications
    .filter(c => c.participants.some(p => parentNames.includes(p.toLowerCase())))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0];
  
  const daysSinceParentContact = lastParentComm 
    ? differenceInDays(today, parseISO(lastParentComm.date))
    : 999;
  
  // Check for milestones
  const recentMilestones: string[] = [];
  
  // Recently submitted apps
  const recentlySubmitted = student.colleges.filter(c => {
    if (c.applicationStatus !== 'submitted') return false;
    // Check if there's a recent communication about it
    return student.communications.some(comm => 
      comm.summary.toLowerCase().includes(c.name.toLowerCase()) &&
      comm.summary.toLowerCase().includes('submit')
    );
  });
  if (recentlySubmitted.length > 0) {
    recentMilestones.push(`Submitted ${recentlySubmitted[0].name} application`);
  }
  
  // Completed essays
  const finalEssays = student.essays.filter(e => e.status === 'final');
  if (finalEssays.length > 0 && daysSinceParentContact > 7) {
    recentMilestones.push(`Finalized ${finalEssays[0].school || 'Common App'} essay`);
  }
  
  // Test score received
  const recentTests = student.testScores.filter(t => {
    const testDate = parseISO(t.date);
    return differenceInDays(today, testDate) <= 14;
  });
  if (recentTests.length > 0) {
    recentMilestones.push(`Received ${recentTests[0].testType} score: ${recentTests[0].totalScore}`);
  }
  
  // Milestone triggers immediate email
  if (recentMilestones.length > 0 && daysSinceParentContact > 3) {
    return { isDue: true, reason: 'milestone', milestone: recentMilestones[0] };
  }
  
  // Regular check-in every 4 weeks
  if (daysSinceParentContact >= 28) {
    return { isDue: true, reason: 'scheduled-checkin' };
  }
  
  return { isDue: false, reason: null };
}

// Generate parent email
export function generateParentEmail(student: Student, reason: 'scheduled-checkin' | 'milestone', milestone?: string): ParentEmail {
  const today = new Date();
  const parentName = student.parents[0]?.name.split(' ')[0] || 'there';
  
  // Find last parent contact
  const parentNames = student.parents.map(p => p.name.toLowerCase());
  const lastParentComm = student.communications
    .filter(c => c.participants.some(p => parentNames.includes(p.toLowerCase())))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0];
  
  const daysSinceLastContact = lastParentComm 
    ? differenceInDays(today, parseISO(lastParentComm.date))
    : 0;
  
  let subject = '';
  let body = '';
  
  if (reason === 'milestone' && milestone) {
    // Milestone email - celebrate achievement
    subject = `Great news about ${student.firstName}! 🎉`;
    
    body = `Hi ${parentName},

I wanted to share some exciting news: ${milestone}!

${student.firstName} has been working hard, and this is a wonderful step forward in their college journey.

`;
    
    // Add context based on grade
    if (student.gradeLevel === 12) {
      const submitted = student.colleges.filter(c => c.applicationStatus === 'submitted').length;
      const total = student.colleges.length;
      body += `Current application progress: ${submitted} of ${total} applications submitted.\n\n`;
    }
    
    // Add what's next
    const nextItems = student.missingItems.filter(i => !i.resolved).slice(0, 2);
    if (nextItems.length > 0) {
      body += `Coming up next:\n`;
      nextItems.forEach(item => {
        body += `• ${item.item}\n`;
      });
      body += '\n';
    }
    
    body += `Please don't hesitate to reach out if you have any questions!

Best regards`;
    
  } else {
    // Regular check-in email
    subject = `${student.firstName}'s College Prep Update`;
    
    body = `Hi ${parentName},

I hope this message finds you well! I wanted to give you a quick update on ${student.firstName}'s progress.

`;
    
    // Recent accomplishments
    const wins: string[] = [];
    
    const submittedApps = student.colleges.filter(c => c.applicationStatus === 'submitted');
    if (submittedApps.length > 0) {
      wins.push(`${submittedApps.length} college application(s) submitted`);
    }
    
    const finalEssays = student.essays.filter(e => e.status === 'final');
    if (finalEssays.length > 0) {
      wins.push(`${finalEssays.length} essay(s) finalized`);
    }
    
    if (student.gpa && student.gpa >= 3.5) {
      wins.push(`Maintaining a strong ${student.gpa} GPA`);
    }
    
    const leadership = student.activities.filter(a => a.leadershipRole);
    if (leadership.length > 0) {
      wins.push(`Showing leadership as ${leadership[0].leadershipRole} in ${leadership[0].name}`);
    }
    
    if (wins.length > 0) {
      body += `**Recent Progress:**\n`;
      wins.forEach(win => {
        body += `✓ ${win}\n`;
      });
      body += '\n';
    }
    
    // Current focus
    body += `**Current Focus:**\n`;
    
    if (student.gradeLevel === 12) {
      const inProgress = student.colleges.filter(c => c.applicationStatus === 'in-progress');
      if (inProgress.length > 0) {
        body += `We're currently working on ${inProgress.length} application(s), including ${inProgress[0].name}.\n`;
      }
      const pendingEssays = student.essays.filter(e => e.status !== 'final');
      if (pendingEssays.length > 0) {
        body += `${student.firstName} is refining their essays to make each application shine.\n`;
      }
    } else if (student.gradeLevel === 11) {
      body += `${student.firstName} is building a strong foundation for applications next year. `;
      if (student.testScores.length === 0) {
        body += `We're planning their SAT/ACT testing strategy. `;
      }
      if (student.hook) {
        body += `Their unique story is coming together nicely around ${student.hook.toLowerCase().slice(0, 50)}...\n`;
      }
    } else {
      body += `${student.firstName} is exploring activities and building academic strength. It's exciting to see their interests develop!\n`;
    }
    
    body += `\n`;
    
    // Next meeting
    if (student.nextMeeting) {
      body += `Our next session is scheduled for ${format(parseISO(student.nextMeeting), 'MMMM d')}.\n\n`;
    }
    
    body += `As always, please feel free to reach out with any questions or concerns. I'm here to help!

Best regards`;
  }
  
  return {
    subject,
    body,
    reason,
    daysSinceLastContact,
    milestone
  };
}

// Get all students needing parent emails
export function getStudentsNeedingParentEmail(students: Student[]): Array<{ student: Student; emailData: ParentEmail }> {
  const results: Array<{ student: Student; emailData: ParentEmail }> = [];
  
  students.forEach(student => {
    if (student.parents.length === 0) return;
    
    const check = isParentEmailDue(student);
    if (check.isDue && check.reason) {
      const emailData = generateParentEmail(student, check.reason, check.milestone);
      results.push({ student, emailData });
    }
  });
  
  // Sort by urgency (milestones first, then by days since contact)
  return results.sort((a, b) => {
    if (a.emailData.reason === 'milestone' && b.emailData.reason !== 'milestone') return -1;
    if (b.emailData.reason === 'milestone' && a.emailData.reason !== 'milestone') return 1;
    return b.emailData.daysSinceLastContact - a.emailData.daysSinceLastContact;
  });
}

