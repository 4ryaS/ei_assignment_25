// src/exercises/exercise2-mini-project/core/ScheduleManager.ts
import { IObserver, ISubject } from "../../exercise1-design-patterns/behavioral/SystemObserver";
import { Logger } from "../utils/Logger";
import { TaskNotFoundError, TaskConflictError } from "../utils/CustomErrors";
import { Task, Priority } from "./Task";

interface ConflictInfo {
    newTask: Task;
    existingTask: Task;
}

export class ScheduleManager implements ISubject {
    private static instance: ScheduleManager;
    private tasks: Task[] = [];
    private observers: IObserver[] = [];
    private lastConflict: ConflictInfo | null = null;
    private logger = Logger.getInstance();

    private constructor() {}

    public static getInstance(): ScheduleManager {
        if (!ScheduleManager.instance) {
            ScheduleManager.instance = new ScheduleManager();
        }
        return ScheduleManager.instance;
    }

    // Observer pattern methods
    public subscribe(observer: IObserver): void {
        this.observers.push(observer);
    }

    public unsubscribe(observer: IObserver): void {
        this.observers = this.observers.filter(obs => obs !== observer);
    }

    public notify(): void {
        for (const observer of this.observers) {
            observer.update(this);
        }
    }

    public getLastConflict(): ConflictInfo | null {
        return this.lastConflict;
    }

    // Core business logic
    public addTask(task: Task): boolean {
        for (const existingTask of this.tasks) {
            // Check for overlap: (StartA < EndB) and (EndA > StartB)
            if (task.startTime < existingTask.endTime && task.endTime > existingTask.startTime) {
                this.lastConflict = { newTask: task, existingTask };
                this.logger.log('WARN', `Conflict detected when trying to add task: ${task.description}`);
                this.notify(); // Notifies observers (e.g., ConflictNotifier)
                return false; // Indicate failure due to conflict
            }
        }

        this.tasks.push(task);
        this.sortTasks();
        this.logger.log('INFO', `Task added successfully: ${task.description}`);
        console.log("Task added successfully. No conflicts.");
        return true;
    }

    public removeTask(description: string): void {
        const initialLength = this.tasks.length;
        this.tasks = this.tasks.filter(task => task.description !== description);

        if (this.tasks.length === initialLength) {
            this.logger.log('ERROR', `Attempted to remove non-existent task: ${description}`);
            throw new TaskNotFoundError(`Error: Task not found.`);
        }
        this.logger.log('INFO', `Task removed successfully: ${description}`);
        console.log("Task removed successfully.");
    }
    
    public getTask(description: string): Task {
        const task = this.tasks.find(t => t.description === description);
        if (!task) {
            throw new TaskNotFoundError(`Error: Task "${description}" not found.`);
        }
        return task;
    }

    public getTasks(): readonly Task[] {
        return this.tasks;
    }

    public getTasksByPriority(priority: Priority): readonly Task[] {
        return this.tasks.filter(task => task.priority === priority);
    }

    private sortTasks(): void {
        this.tasks.sort((a, b) => a.startTime.getTime() - b.startTime.getTime());
    }
}