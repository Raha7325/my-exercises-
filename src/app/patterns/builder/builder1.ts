export class PaymentConfig {
    retry!: number;
    currency!: string;
    enableLog!: boolean;
    enableNotification!: boolean;
}

export class PaymentConfigBuilder {
    private config = new PaymentConfig();

    setRetry(count: number) {
        this.config.retry = count;
        return this;
    }

    setCurrency(currency: string) {
        this.config.currency = currency;
        return this;
    }

    enableLog() {
        this.config.enableLog = true;
        return this;
    }

    enableNotification() {
        this.config.enableNotification = true;
        return this;
    }

    build() {
        return this.config;
    }
}


export const config = new PaymentConfigBuilder()
  .setRetry(3)
  .setCurrency('IRR')
  .enableLog()
  .build();