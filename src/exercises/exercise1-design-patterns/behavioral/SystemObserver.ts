export interface IObserver {
    update(subject: ISubject): void;
}

export interface ISubject {
    subscribe(observer: IObserver): void;
    unsubscribe(observer: IObserver): void;
    notify(): void;
}

// The Subject (or Publisher)
export class SystemHealthMonitor implements ISubject {
    public cpuLoad: number = 0;
    private observers: IObserver[] = [];

    public subscribe(observer: IObserver): void {
        this.observers.push(observer);
    }

    public unsubscribe(observer: IObserver): void {
        const observerIndex = this.observers.indexOf(observer);
        if (observerIndex !== -1) {
            this.observers.splice(observerIndex, 1);
        }
    }

    public notify(): void {
        for (const observer of this.observers) {
            observer.update(this);
        }
    }
    
    // Business logic that triggers notifications
    public setCpuLoad(load: number): void {
        this.cpuLoad = load;
        console.log(`\nSystem health monitor updated. CPU Load: ${this.cpuLoad}%`);
        if (this.cpuLoad > 80) {
            this.notify();
        }
    }
}

// Concrete Observers
export class DashboardUI implements IObserver {
    public update(subject: ISubject): void {
        if (subject instanceof SystemHealthMonitor) {
            console.log(`DashboardUI: CPU load is critical at ${subject.cpuLoad}%. Displaying warning.`);
        }
    }
}

export class Alerter implements IObserver {
    public update(subject: ISubject): void {
        if (subject instanceof SystemHealthMonitor) {
            console.log(`Alerter: CPU load ${subject.cpuLoad}% exceeds threshold. Sending alert.`);
        }
    }
}