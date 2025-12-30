import { format, formatDistanceToNow, parseISO, isAfter, isBefore, addDays } from 'date-fns';
import { Student, GradeLevel, StudentStatus, Communication, MissingItem } from '../types';

export function formatDate(dateString: string): string {
  try {
    return format(parseISO(dateString), 'MMM d, yyyy');
  } catch {
    return dateString;
  }
}

export function formatRelativeDate(dateString: string): string {
  try {
    return formatDistanceToNow(parseISO(dateString), { addSuffix: true });
  } catch {
    return dateString;
  }
}

export function getGradeLabel(grade: GradeLevel): string {
  const labels: Record<GradeLevel, string> = {
    9: 'Freshman',
    10: 'Sophomore',
    11: 'Junior',
    12: 'Senior'
  };
  return labels[grade];
}

export function getGradeTheme(grade: GradeLevel): string {
  const themes: Record<GradeLevel, string> = {
    9: 'Foundation',
    10: 'Focus',
    11: 'Peak',
    12: 'Execute'
  };
  return themes[grade];
}

export function getStatusColor(status: StudentStatus): string {
  const colors: Record<StudentStatus, string> = {
    'on-track': 'bg-sage text-white',
    'needs-attention': 'bg-amber text-white',
    'urgent': 'bg-coral text-white',
    'completed': 'bg-slate text-white'
  };
  return colors[status];
}

export function getStatusLabel(status: StudentStatus): string {
  const labels: Record<StudentStatus, string> = {
    'on-track': 'On Track',
    'needs-attention': 'Needs Attention',
    'urgent': 'Urgent',
    'completed': 'Completed'
  };
  return labels[status];
}

export function getPriorityColor(priority: MissingItem['priority']): string {
  const colors: Record<MissingItem['priority'], string> = {
    'low': 'bg-stone/20 text-stone',
    'medium': 'bg-info/20 text-info',
    'high': 'bg-amber/20 text-amber-dark',
    'urgent': 'bg-coral/20 text-coral'
  };
  return colors[priority];
}

export function getCommunicationIcon(type: Communication['type']): string {
  const icons: Record<Communication['type'], string> = {
    'email': '📧',
    'phone': '📞',
    'meeting': '👥',
    'note': '📝',
    'text': '💬'
  };
  return icons[type];
}

export function getUpcomingDeadlines(students: Student[]): Array<{ student: Student; item: MissingItem }> {
  const deadlines: Array<{ student: Student; item: MissingItem }> = [];
  const now = new Date();
  const twoWeeksFromNow = addDays(now, 14);
  
  students.forEach(student => {
    student.missingItems
      .filter(item => !item.resolved && item.dueDate)
      .forEach(item => {
        const dueDate = parseISO(item.dueDate!);
        if (isBefore(dueDate, twoWeeksFromNow) && isAfter(dueDate, addDays(now, -1))) {
          deadlines.push({ student, item });
        }
      });
  });
  
  return deadlines.sort((a, b) => {
    const dateA = parseISO(a.item.dueDate!);
    const dateB = parseISO(b.item.dueDate!);
    return dateA.getTime() - dateB.getTime();
  });
}

export function getPendingFollowUps(students: Student[]): Array<{ student: Student; communication: Communication }> {
  const followUps: Array<{ student: Student; communication: Communication }> = [];
  const now = new Date();
  
  students.forEach(student => {
    student.communications
      .filter(comm => comm.followUpNeeded && comm.followUpDate)
      .forEach(comm => {
        const followUpDate = parseISO(comm.followUpDate!);
        if (isBefore(followUpDate, addDays(now, 7))) {
          followUps.push({ student, communication: comm });
        }
      });
  });
  
  return followUps.sort((a, b) => {
    const dateA = parseISO(a.communication.followUpDate!);
    const dateB = parseISO(b.communication.followUpDate!);
    return dateA.getTime() - dateB.getTime();
  });
}

export function getStudentSummary(student: Student): string {
  const parts: string[] = [];
  
  // Grade and status
  parts.push(`${getGradeLabel(student.gradeLevel)} at ${student.school}`);
  
  // GPA
  if (student.gpa) {
    parts.push(`GPA: ${student.gpa}${student.weightedGpa ? ` (${student.weightedGpa} W)` : ''}`);
  }
  
  // Test scores
  const latestSAT = student.testScores.find(t => t.testType === 'SAT');
  if (latestSAT) {
    parts.push(`SAT: ${latestSAT.totalScore}`);
  }
  
  // Application status (for seniors)
  if (student.gradeLevel === 12 && student.colleges.length > 0) {
    const submitted = student.colleges.filter(c => c.applicationStatus === 'submitted').length;
    parts.push(`${submitted}/${student.colleges.length} apps submitted`);
  }
  
  return parts.join(' • ');
}

export function getApplicationProgress(student: Student): { percentage: number; label: string } {
  if (student.colleges.length === 0) {
    return { percentage: 0, label: 'No schools added' };
  }
  
  const total = student.colleges.length;
  const submitted = student.colleges.filter(c => 
    c.applicationStatus === 'submitted' || 
    c.applicationStatus === 'accepted' || 
    c.applicationStatus === 'rejected' ||
    c.applicationStatus === 'waitlisted' ||
    c.applicationStatus === 'deferred'
  ).length;
  
  const percentage = Math.round((submitted / total) * 100);
  return { 
    percentage, 
    label: `${submitted}/${total} applications complete` 
  };
}

export function generateInitials(firstName: string, lastName: string): string {
  return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
}

export function getAvatarColor(name: string): string {
  const colors = [
    'bg-sage',
    'bg-amber',
    'bg-coral',
    'bg-lavender',
    'bg-info',
    'bg-rose'
  ];
  const index = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) % colors.length;
  return colors[index];
}

