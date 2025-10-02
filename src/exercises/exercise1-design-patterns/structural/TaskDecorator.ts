interface ITask {
    execute(): void;
    getDescription(): string;
}

export class SimpleTask implements ITask {
    constructor(private description: string) {}

    public execute(): void {
        console.log(`Executing task: ${this.description}`);
    }
    public getDescription(): string {
        return this.description;
    }
}

// Base Decorator
abstract class TaskDecorator implements ITask {
    constructor(protected decoratedTask: ITask) {}

    public execute(): void {
        this.decoratedTask.execute();
    }
    public getDescription(): string {
        return this.decoratedTask.getDescription();
    }
}

// Concrete Decorator
export class UrgentTaskDecorator extends TaskDecorator {
    public execute(): void {
        this.sendUrgentAlert();
        super.execute();
    }

    private sendUrgentAlert(): void {
        console.log(`[URGENT ALERT] Executing high-priority task: ${this.getDescription()}`);
    }
}