import FlowApi from 'flowcl-node-api-client';
import { emailServiceSending } from './buy';
import { getFlowConfig } from '../../../lib/flowConfig';

export default async function handler(req, res) {
    if (req.method === 'POST') {
        const params = req.body;
        let payload = {
            token: params.token
        };
    
        let serviceName = "payment/getStatus";
        const flowApi = new FlowApi(getFlowConfig());
        let response = await flowApi.send(serviceName, payload, "GET");

        console.log('DATA CHECK PAYMENT', response);

        /* DATA CHECK PAYMENT {
            flowOrder: 881754,
            commerceOrder: '1785',
            requestDate: '2022-03-12 06:48:10',
            status: 2,
            subject: 'Pago de prueba',
            currency: 'CLP',
            amount: '5000',
            payer: 'efuentealba@json.cl',
            optional: null,
            pending_info: { media: null, date: null },
            paymentData: {
                date: '2022-03-12 06:48:47',
                media: 'Webpay',
                conversionDate: null,
                conversionRate: null,
                amount: '5000.00',
                fee: '160.00',
                balance: 4810,
                transferDate: '2022-03-14 00:00:00',
                currency: 'CLP',
                taxes: 30
            },
            merchantId: null
        } */
        
    
        if (response.status !== 2) {
            // payment fail
            console.log('Payment error');
        } else {
            // payment success: here should be update data payment status and send the email
            // Ej. updatePayment();
            emailServiceSending();
        }
        res.status(200).json(params);   
    }
}