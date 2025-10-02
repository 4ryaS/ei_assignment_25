import { IObserver, ISubject } from "../../exercise1-design-patterns/behavioral/SystemObserver";
import { ScheduleManager } from "../core/ScheduleManager";
import { TaskConflictError } from "../utils/CustomErrors";

export class ConflictNotifier implements IObserver {
    public update(subject: ISubject): void {
        if (subject instanceof ScheduleManager) {
            const conflictInfo = subject.getLastConflict();
            if (conflictInfo) {
                // In a real app, this could send an email, push notification, etc.
                // For this console app, we just log it.
                const errorMessage = `Error: Task conflicts with existing task "${conflictInfo.existingTask.description}".`;
                console.error(errorMessage);
                // Throwing here allows the calling code to catch it.
                throw new TaskConflictError(errorMessage);
            }
        }
    }
}