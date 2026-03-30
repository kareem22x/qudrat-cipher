import { Task, DailySchedule, Progress } from '@/types';
import { generateSchedule, getAllTasks, TOTAL_QUANT_TASKS, TOTAL_VERBAL_TASKS, START_DATE } from './data';

export class StudyScheduler {
  private tasks: Task[];
  private schedule: DailySchedule[];
  private currentDay: number;

  constructor() {
    this.tasks = getAllTasks();
    this.schedule = generateSchedule();
    this.currentDay = this.calculateCurrentDay();
  }

  private calculateCurrentDay(): number {
    const now = new Date();
    const diffTime = now.getTime() - START_DATE.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return Math.max(0, Math.min(diffDays, 41)); // 0-41 for 42 days
  }

  getCurrentDayTasks(): Task[] {
    if (this.currentDay >= this.schedule.length) return [];
    
    const todaySchedule = this.schedule[this.currentDay];
    const todayTasks: Task[] = [];
    
    // First, add custom tasks for today
    const customTasksToday = this.tasks.filter(t => 
      t.custom && t.day === this.currentDay + 1 && !t.completed
    );
    todayTasks.push(...customTasksToday);
    
    // Then add regular scheduled tasks
    // Get uncompleted quant tasks (excluding custom tasks)
    const uncompletedQuant = this.tasks.filter(t => 
      t.type === 'quant' && !t.completed && !t.custom
    );
    const quantToAdd = uncompletedQuant.slice(0, Math.max(0, todaySchedule.quantTasks - customTasksToday.filter(t => t.type === 'quant').length));
    todayTasks.push(...quantToAdd);
    
    // Get uncompleted verbal tasks (excluding custom tasks)
    const uncompletedVerbal = this.tasks.filter(t => 
      t.type === 'verbal' && !t.completed && !t.custom
    );
    const verbalToAdd = uncompletedVerbal.slice(0, Math.max(0, todaySchedule.verbalTasks - customTasksToday.filter(t => t.type === 'verbal').length));
    todayTasks.push(...verbalToAdd);
    
    return todayTasks;
  }

  getProgress(): Progress {
    const quantCompleted = this.tasks.filter(t => t.type === 'quant' && t.completed).length;
    const verbalCompleted = this.tasks.filter(t => t.type === 'verbal' && t.completed).length;
    
    return {
      quantCompleted,
      verbalCompleted,
      quantTotal: TOTAL_QUANT_TASKS,
      verbalTotal: TOTAL_VERBAL_TASKS
    };
  }

  completeTask(taskId: string): void {
    const task = this.tasks.find(t => t.id === taskId);
    if (task) {
      task.completed = true;
    }
  }

  uncompleteTask(taskId: string): void {
    const task = this.tasks.find(t => t.id === taskId);
    if (task) {
      task.completed = false;
    }
  }

  getTasks(): Task[] {
    return [...this.tasks];
  }

  getSchedule(): DailySchedule[] {
    return [...this.schedule];
  }

  getCurrentDay(): number {
    return this.currentDay;
  }

  getTodaySchedule(): DailySchedule | null {
    return this.currentDay < this.schedule.length ? this.schedule[this.currentDay] : null;
  }

  addCustomTask(customTask: any): void {
    const newTask: Task = {
      id: customTask.id,
      title: customTask.title,
      type: customTask.type,
      questions: customTask.questions,
      pdfUrl: customTask.pdfUrl,
      day: this.currentDay + 1, // Add to current day
      completed: false,
      custom: true,
      pdfFile: customTask.pdfFile
    };
    this.tasks.push(newTask);
  }
}
