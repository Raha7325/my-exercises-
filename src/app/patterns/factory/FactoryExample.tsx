'use client'
import { PaymentFactory } from "./factory1";
import { PaymentConfigBuilder } from '../builder/builder1';

export default function PayButtonForFactoryExample() {
    const handlePay = async ({ method, amount }: {
        method: 'online' | 'wallet' | 'card';
        amount: number;
    }) => {
        const config = new PaymentConfigBuilder()
            .setRetry(3)
            .enableLog()
            .enableNotification()
            .build();
        const gateway = PaymentFactory.create(method, config);
        await gateway.pay(amount);
    }
    return (
        <button className="bg-red-200 rounded-md w-20 text-gray-800 cursor-pointer" onClick={() => handlePay({
            method: 'wallet',
            amount: 10000
        })}>Pay factory</button>
    )
}