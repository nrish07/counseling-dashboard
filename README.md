# Alia - College Counseling Operations App

A comprehensive college counseling operations platform built with React, TypeScript, and Tailwind CSS. Monitor student progress, schedule meetings, communicate with families, and keep everyone in the loop.

## 🎓 Features

### Dashboard
- At-a-glance overview of all students
- Alerts for students needing attention
- Upcoming deadlines and follow-up reminders
- Grade distribution visualization
- Recent activity feed

### Student Management
- Complete student profiles with 9-12 grade roadmap tracking
- Academic records: GPA, courses, test scores
- Extracurricular activities and summer experiences
- Teacher relationships for recommendation tracking
- College application status and essay tracking

### The Alia Blueprint
Based on a comprehensive 9-12 roadmap system:
- **Freshman (9th)**: Foundation and exploration
- **Sophomore (10th)**: Rigor, focus, and first real moves
- **Junior (11th)**: Peak rigor, narrative, testing, essays
- **Senior (12th)**: Execute, maintain, and communicate well

### Communication Tracking
- Log emails, calls, meetings, notes, and texts
- Track participants (students, parents, others)
- Set follow-up reminders
- Tag communications for easy filtering
- Search across all communications

### Action Items & Missing Pieces
- Track missing items by category (academic, testing, essays, etc.)
- Priority levels (low, medium, high, urgent)
- Due date tracking
- Check off completed items

### Parent Portal
- Shareable view-only portal for parents
- Current progress and goals
- Application status (for juniors/seniors)
- Recent communications summary
- Upcoming meetings and action items

### Calendar
- Visual monthly calendar
- View meetings, deadlines, and follow-ups
- Click dates to see details
- Upcoming events sidebar

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## 🎨 Design Philosophy

The app uses a warm, professional aesthetic designed to feel trustworthy and sophisticated:

- **Colors**: Warm amber and coral accents with sage green for positive actions
- **Typography**: Playfair Display for headings, DM Sans for body text
- **Layout**: Clean, spacious design with subtle shadows and gradients

## 📁 Project Structure

```
src/
├── components/       # Reusable UI components
├── pages/           # Main page components
├── hooks/           # Custom React hooks (useStore)
├── types/           # TypeScript type definitions
├── utils/           # Helper functions
└── data/            # Sample data
```

## 📊 Data Storage

Data is persisted to localStorage for simplicity. You can:
- **Export**: Download all data as JSON from Settings
- **Import**: Upload a previously exported JSON file
- **Reset**: Clear all data and reload sample data

## 🔗 Key Routes

- `/` - Dashboard
- `/students` - Student list
- `/students/:id` - Student detail page
- `/students/new` - Add new student
- `/communications` - All communications
- `/calendar` - Calendar view
- `/settings` - App settings
- `/parent/:id` - Parent portal (shareable)

## 📝 Sample Data

The app comes preloaded with sample students demonstrating various scenarios:
- Emma Chen (11th) - On track, strong neuroscience + art narrative
- Marcus Thompson (12th) - Needs attention, community organizing focus
- Sophia Rodriguez (10th) - On track, environmental science interest
- James Kim (9th) - On track, exploring robotics and business

## 🛠 Tech Stack

- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **React Router** for navigation
- **Lucide React** for icons
- **date-fns** for date manipulation
- **Vite** for build tooling

## 📱 Future Enhancements

Potential additions:
- Email integration for automatic communication logging
- Calendar sync (Google Calendar, Outlook)
- Document storage for essays and resumes
- Multi-user support with role-based access
- Mobile app version
- Analytics and reporting

---

Built with ❤️ for college counselors who want to keep students and families in the loop.
