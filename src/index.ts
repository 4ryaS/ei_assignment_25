import * as readlineSync from 'readline-sync';
import { ScheduleManager } from './exercises/exercise2-mini-project/core/ScheduleManager';
import { TaskFactory } from './exercises/exercise2-mini-project/patterns/TaskFactory';
import { ConflictNotifier } from './exercises/exercise2-mini-project/patterns/ConflictObserver';
import { Logger } from './exercises/exercise2-mini-project/utils/Logger';
import { Priority, Task } from './exercises/exercise2-mini-project/core/Task';

class AstronautScheduleApp {
    private scheduleManager: ScheduleManager;
    private logger: Logger;
    private isRunning: boolean = true;

    constructor() {
        this.scheduleManager = ScheduleManager.getInstance();
        this.logger = Logger.getInstance();
        
        // Setup Observer Pattern
        const conflictNotifier = new ConflictNotifier();
        this.scheduleManager.subscribe(conflictNotifier);
        
        this.logger.log('INFO', 'Application started.');
    }

    public run(): void {
        console.log('--- Astronaut Daily Schedule Organizer ---');
        while (this.isRunning) {
            this.showMenu();
            const choice = readlineSync.question('> ');
            this.handleChoice(choice.trim());
        }
        console.log('Exiting application. Goodbye!');
        this.logger.log('INFO', 'Application shut down.');
    }

    private showMenu(): void {
        console.log('\nMenu:');
        console.log('1. Add Task');
        console.log('2. Remove Task');
        console.log('3. View All Tasks');
        console.log('4. Edit Task'); // Optional Requirement
        console.log('5. Mark Task as Completed'); // Optional Requirement
        console.log('6. View Tasks by Priority'); // Optional Requirement
        console.log('7. Exit');
    }

    private handleChoice(choice: string): void {
        try {
            switch (choice) {
                case '1': this.addTask(); break;
                case '2': this.removeTask(); break;
                case '3': this.viewTasks(); break;
                case '4': this.editTask(); break;
                case '5': this.markTaskCompleted(); break;
                case '6': this.viewTasksByPriority(); break;
                case '7': this.isRunning = false; break;
                default:
                    console.error('Invalid choice. Please select a valid option.');
                    this.logger.log('WARN', `Invalid menu choice: ${choice}`);
            }
        } catch (error: any) {
            console.error(`Operation failed: ${error.message}`);
            this.logger.log('ERROR', `An error occurred: ${error.message}`);
        }
    }

    private addTask(): void {
        const description = readlineSync.question('Enter description: ');
        const startTime = readlineSync.question('Enter start time (HH:MM): ');
        const endTime = readlineSync.question('Enter end time (HH:MM): ');
        const priority = readlineSync.question('Enter priority (High, Medium, Low): ');

        const task = TaskFactory.createTask(description, startTime, endTime, priority);
        this.scheduleManager.addTask(task);
    }
    
    private removeTask(): void {
        const description = readlineSync.question('Enter description of task to remove: ');
        this.scheduleManager.removeTask(description);
    }
    
    private viewTasks(): void {
        const tasks = this.scheduleManager.getTasks();
        if (tasks.length === 0) {
            console.log('No tasks scheduled for the day.');
            return;
        }
        console.log('\n--- All Tasks (sorted by start time) ---');
        tasks.forEach(task => console.log(task.toString()));
    }
    
    // Implementation of Optional Requirements [cite: 39, 40, 41]
    private editTask(): void {
        const description = readlineSync.question('Enter description of task to edit: ');
        // For simplicity, we remove and re-add. A real app might update in place.
        const oldTask = this.scheduleManager.getTask(description);
        console.log(`Editing task: ${oldTask.toString()}`);
        this.scheduleManager.removeTask(description); // Temporarily remove
        
        try {
            console.log('Enter new details (leave blank to keep old value):');
            const newDesc = readlineSync.question(`New description (${oldTask.description}): `) || oldTask.description;
            const newStart = readlineSync.question(`New start time (${oldTask.startTime.toTimeString().slice(0, 5)}): `) || oldTask.startTime.toTimeString().slice(0, 5);
            const newEnd = readlineSync.question(`New end time (${oldTask.endTime.toTimeString().slice(0, 5)}): `) || oldTask.endTime.toTimeString().slice(0, 5);
            const newPrio = readlineSync.question(`New priority (${oldTask.priority}): `) || oldTask.priority;

            const updatedTask = TaskFactory.createTask(newDesc, newStart, newEnd, newPrio);
            
            if (!this.scheduleManager.addTask(updatedTask)) {
                // If adding the new task fails (e.g., conflict), restore the old one
                console.log('Edit failed due to conflict. Reverting changes.');
                this.scheduleManager.addTask(oldTask); // Re-add original task
            } else {
                console.log('Task updated successfully.');
            }
        } catch (e: any) {
            console.log(`Error during edit: ${e.message}. Reverting changes.`);
            this.scheduleManager.addTask(oldTask); // Ensure old task is not lost on error
        }
    }
    
    private markTaskCompleted(): void {
        const description = readlineSync.question('Enter description of task to mark as completed: ');
        const task = this.scheduleManager.getTask(description);
        task.markCompleted();
        console.log(`Task "${description}" marked as completed.`);
        this.logger.log('INFO', `Task completed: ${description}`);
    }
    
    private viewTasksByPriority(): void {
        const priority = readlineSync.question('Enter priority to view (High, Medium, Low): ') as Priority;
        const tasks = this.scheduleManager.getTasksByPriority(priority);
        if (tasks.length === 0) {
            console.log(`No tasks found with priority: ${priority}`);
            return;
        }
        console.log(`\n--- Tasks with Priority: ${priority} ---`);
        tasks.forEach(task => console.log(task.toString()));
    }
}

// --- Application Start ---
const app = new AstronautScheduleApp();
app.run();