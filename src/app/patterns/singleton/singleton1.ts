export class Singleton1 {
    private static instance: Singleton1;
    public settings: { theme: string; language: string };

    private constructor() {
        this.settings = { theme: 'light', language: 'en' };
    }

    public static getInstance(): Singleton1 {
        if (!Singleton1.instance) {
            Singleton1.instance = new Singleton1()
        }
        return Singleton1.instance
    }

    public setSetting(key: string, value: string) {
        this.settings[key as keyof typeof this.settings] = value
    }
    public getSetting(key: string) {
        return this.settings[key as keyof typeof this.settings];
    }

}