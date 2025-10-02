// The Command interface
export interface ICommand {
    execute(): void;
    undo(): void;
}

// The Receiver
export class TextEditor {
    public content: string = "";

    public addText(text: string): void {
        this.content += text;
        console.log(`Current Content: "${this.content}"`);
    }

    public deleteText(length: number): void {
        this.content = this.content.slice(0, -length);
        console.log(`Current Content: "${this.content}"`);
    }
}

// A Concrete Command
export class AddTextCommand implements ICommand {
    private textToAdd: string;

    constructor(private editor: TextEditor, text: string) {
        this.textToAdd = text;
    }

    public execute(): void {
        this.editor.addText(this.textToAdd);
    }

    public undo(): void {
        this.editor.deleteText(this.textToAdd.length);
    }
}

// The Invoker
export class CommandHistory {
    private history: ICommand[] = [];

    public executeCommand(command: ICommand): void {
        command.execute();
        this.history.push(command);
    }

    public undoLastCommand(): void {
        const lastCommand = this.history.pop();
        if (lastCommand) {
            console.log('--- Undoing last action ---');
            lastCommand.undo();
        } else {
            console.log('Nothing to undo.');
        }
    }
}