'use client'
import { PaymentFactory, } from '../factory/factory1';
import { PaymentConfigBuilder } from './builder1';

export default function PayButtonBuilderExample() {
    const handlePay = async () => {
        const config = new PaymentConfigBuilder()
            .setCurrency('IRR')
            .setRetry(3)
            .enableLog()
            .enableNotification()
            .build();

        const gateway = PaymentFactory.create('online', config);
        await gateway.pay(100_000);
    };

    return <button className='bg-blue-300 text-gray-700 rounded-md p-4 cursor-pointer' onClick={handlePay}>Pay builder</button>;
}
