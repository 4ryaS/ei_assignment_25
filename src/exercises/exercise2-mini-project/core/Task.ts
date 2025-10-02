export type Priority = 'High' | 'Medium' | 'Low';

export class Task {
    public isCompleted: boolean = false;

    constructor(
        public readonly description: string,
        public readonly startTime: Date,
        public readonly endTime: Date,
        public readonly priority: Priority
    ) {}

    public markCompleted(): void {
        this.isCompleted = true;
    }

    public toString(): string {
        const formatTime = (date: Date) => date.toTimeString().slice(0, 5);
        const status = this.isCompleted ? '[Completed]' : '';
        return `${formatTime(this.startTime)}-${formatTime(this.endTime)}: ${this.description} [${this.priority}] ${status}`.trim();
    }
}