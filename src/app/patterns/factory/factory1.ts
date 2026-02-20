import { PaymentConfig } from '../builder/builder1'

interface PaymentGateway {
    pay(amount: number): Promise<void>
}


class OnlinePayment implements PaymentGateway {
    constructor(private config: PaymentConfig) { }

    async pay(amount: number) {
        console.log(this.config);
        console.log(`Paid ${amount} via Online Gateway`);
    }
}

class WalletPayment implements PaymentGateway {
    async pay(amount: number) {
        console.log(`Paid ${amount} via Wallet`);
    }
}

class CardPayment implements PaymentGateway {
    async pay(amount: number) {
        console.log(`Paid ${amount} via Card`);
    }
}



export class PaymentFactory {
    static create(
        method: 'online' | 'wallet' | 'card',
        config: PaymentConfig
    ): PaymentGateway {
        switch (method) {
            case 'online':
                return new OnlinePayment(config);
            case 'wallet':
                return new WalletPayment();
            case 'card':
                return new CardPayment();
            default:
                throw new Error('Unsupported payment method');
        }
    }
}