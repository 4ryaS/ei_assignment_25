import { Task, Priority } from "../core/Task";
import { ValidationError } from "../utils/CustomErrors";

export class TaskFactory {
    public static createTask(description: string, startTimeStr: string, endTimeStr: string, priority: string): Task {
        // Validation at the creation boundary
        if (!description) {
            throw new ValidationError("Task description cannot be empty.");
        }

        const validPriorities: Priority[] = ['High', 'Medium', 'Low'];
        if (!validPriorities.includes(priority as Priority)) {
            throw new ValidationError(`Invalid priority: ${priority}. Must be one of ${validPriorities.join(', ')}.`);
        }
        
        const startTime = this.parseTime(startTimeStr);
        const endTime = this.parseTime(endTimeStr);

        if (startTime >= endTime) {
            throw new ValidationError("End time must be after start time.");
        }

        return new Task(description, startTime, endTime, priority as Priority);
    }

    private static parseTime(timeStr: string): Date {
        const regex = /^([01]\d|2[0-3]):([0-5]\d)$/;
        if (!regex.test(timeStr)) {
            throw new ValidationError(`Error: Invalid time format. Please use HH:MM. Received: ${timeStr}`);
        }
        const [hours, minutes] = timeStr.split(':').map(Number);
        const date = new Date();
        date.setHours(hours, minutes, 0, 0);
        return date;
    }
}