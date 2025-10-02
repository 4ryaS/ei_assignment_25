interface INotification {
    send(recipient: string, message: string): void;
}

class EmailNotification implements INotification {
    send(recipient: string, message: string): void {
        console.log(`Sending Email to ${recipient}: "${message}"`);
    }
}

class SMSNotification implements INotification {
    send(recipient: string, message: string): void {
        console.log(`Sending SMS to ${recipient}: "${message}"`);
    }
}

export class NotificationFactory {
    public static createNotification(type: 'EMAIL' | 'SMS'): INotification {
        switch (type) {
            case 'EMAIL':
                return new EmailNotification();
            case 'SMS':
                return new SMSNotification();
            default:
                throw new Error('Invalid notification type specified.');
        }
    }
}