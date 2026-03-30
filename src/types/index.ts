export interface Task {
  id: string;
  type: 'quant' | 'verbal';
  title: string;
  questions: number;
  completed: boolean;
  pdfUrl?: string;
  day?: number;
  custom?: boolean;
  pdfFile?: File;
}

export interface DailySchedule {
  day: number;
  week: number;
  quantTasks: number;
  verbalTasks: number;
  date: Date;
}

export interface Progress {
  quantCompleted: number;
  verbalCompleted: number;
  quantTotal: number;
  verbalTotal: number;
}

export interface StudyState {
  tasks: Task[];
  currentDay: number;
  progress: Progress;
  examDate: Date;
}
