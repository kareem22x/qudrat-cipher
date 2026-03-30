import { Task, DailySchedule } from '@/types';
import { arabicTaskNames } from './arabic';

// Constants
export const TOTAL_QUANT_TASKS = 125;
export const TOTAL_VERBAL_TASKS = 215;
export const EXAM_DATE = new Date('2025-05-11');
export const START_DATE = new Date('2025-03-29'); // 42 days before exam

// Generate quantitative bank tasks (1-125)
export function generateQuantTasks(): Task[] {
  return Array.from({ length: TOTAL_QUANT_TASKS }, (_, i) => ({
    id: `quant-${i + 1}`,
    title: `البنك الكمي رقم ${i + 1}`,
    type: 'quant' as const,
    questions: 48,
    pdfUrl: `https://example.com/quant-bank-${i + 1}.pdf`,
    day: Math.floor(i / 3) + 1, // 3 banks per day approximately
    completed: false
  }));
}

// Generate verbal section tasks (1-215)
export function generateVerbalTasks(): Task[] {
  return Array.from({ length: TOTAL_VERBAL_TASKS }, (_, i) => ({
    id: `verbal-${i + 1}`,
    title: `القسم اللفظي رقم ${i + 1}`,
    type: 'verbal' as const,
    questions: 13,
    pdfUrl: `https://example.com/verbal-section-${i + 1}.pdf`,
    day: Math.floor(i / 5) + 1, // 5 sections per day approximately
    completed: false
  }));
}

// Generate 6-week schedule
export const generateSchedule = (): DailySchedule[] => {
  const schedule: DailySchedule[] = [];
  let quantAssigned = 0;
  let verbalAssigned = 0;

  for (let week = 1; week <= 6; week++) {
    for (let day = 1; day <= 7; day++) {
      const dayNumber = (week - 1) * 7 + day;
      const date = new Date(START_DATE);
      date.setDate(START_DATE.getDate() + dayNumber - 1);

      let quantTasks = 0;
      let verbalTasks = 0;

      if (week === 1) {
        quantTasks = 2;
        verbalTasks = 4;
      } else if (week === 2 || week === 3) {
        quantTasks = 3;
        verbalTasks = 5;
      } else if (week === 4 || week === 5) {
        quantTasks = 4;
        verbalTasks = 6;
      } else if (week === 6) {
        // Week 6: remaining tasks + mock exams
        const remainingQuant = TOTAL_QUANT_TASKS - quantAssigned;
        const remainingVerbal = TOTAL_VERBAL_TASKS - verbalAssigned;
        
        if (dayNumber <= 3) {
          quantTasks = Math.min(remainingQuant, 5);
          verbalTasks = Math.min(remainingVerbal, 8);
        } else {
          // Mock exam days
          quantTasks = 0;
          verbalTasks = 0;
        }
      }

      // Don't exceed total tasks
      quantTasks = Math.min(quantTasks, TOTAL_QUANT_TASKS - quantAssigned);
      verbalTasks = Math.min(verbalTasks, TOTAL_VERBAL_TASKS - verbalAssigned);

      quantAssigned += quantTasks;
      verbalAssigned += verbalTasks;

      schedule.push({
        day: dayNumber,
        week,
        quantTasks,
        verbalTasks,
        date
      });
    }
  }

  return schedule;
};

export const getAllTasks = (): Task[] => {
  return [...generateQuantTasks(), ...generateVerbalTasks()];
};
