import * as cdk from 'aws-cdk-lib/core';
import { Construct } from 'constructs';
import * as sqs from 'aws-cdk-lib/aws-sqs';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import { NodejsFunction } from 'aws-cdk-lib/aws-lambda-nodejs';
import * as path from 'path';
import { SqsEventSource } from 'aws-cdk-lib/aws-lambda-event-sources';

// Stack to create the infrastructure for the Stream Alert Engine
export class InfraStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // The code that defines your stack goes here

    // example resource
    // const queue = new sqs.Queue(this, 'InfraQueue', {
    //   visibilityTimeout: cdk.Duration.seconds(300)
    // });

    // Create the AlertQueue
    const alertQueue = new sqs.Queue(this, 'AlertQueue', {
      visibilityTimeout: cdk.Duration.seconds(300)
    });

    // Create the AlertHandler Lambda function
    const alertHandler = new NodejsFunction(this, 'AlertHandler', {
      entry: path.join(__dirname, '../lambda/alert-handler.ts'),
      handler: 'handler',
      runtime: lambda.Runtime.NODEJS_20_X,
      environment: {
        ALERT_QUEUE_URL: alertQueue.queueUrl
      }
    });

    // Grant the AlertHandler Lambda function permissions to consume messages from the AlertQueue
    alertQueue.grantConsumeMessages(alertHandler);
    alertHandler.addEventSource(new SqsEventSource(alertQueue));
   
  }
}
