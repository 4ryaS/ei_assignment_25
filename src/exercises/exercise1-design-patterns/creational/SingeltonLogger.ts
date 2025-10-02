// src/exercises/exercise1-design-patterns/creational/SingletonLogger.ts

/**
 * SingletonLogger ensures that there is only one instance of the logger
 * throughout the application. This is crucial for centralized logging.
 */
export class SingletonLogger {
    private static instance: SingletonLogger;
    private logs: string[] = [];

    // Private constructor prevents instantiation with `new`
    private constructor() { }

    /**
     * The static method that controls access to the singleton instance.
     */
    public static getInstance(): SingletonLogger {
        if (!SingletonLogger.instance) {
            SingletonLogger.instance = new SingletonLogger();
        }
        return SingletonLogger.instance;
    }

    public log(level: 'INFO' | 'WARN' | 'ERROR', message: string): void {
        const timestamp = new Date().toISOString();
        const logEntry = `[${timestamp}] [${level}] ${message}`;
        this.logs.push(logEntry);
        console.log(logEntry); // For immediate feedback in console apps
    }

    public getLogs(): string[] {
        return this.logs;
    }
}