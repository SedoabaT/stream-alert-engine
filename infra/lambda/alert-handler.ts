import { SQSEvent } from 'aws-lambda';


// Lambda function to handle alerts from the AlertQueue
export const handler = async (event: SQSEvent) => {
  for (const record of event.Records) {
    const alert = JSON.parse(record.body);
    console.log(`New ${alert.type} alert:`, alert);
  }
};