#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import { 
  aws_cognito as cognito,
  aws_apigateway as apigateway,
  aws_lambda as lambda,
  aws_dynamodb as dynamodb,
  aws_iam as iam,
  RemovalPolicy,
  CfnOutput,
  Duration
  Stack
} from 'aws-cdk-lib';

class ExpenseMngStack extends Stack {
  constructor(scope, id, props) {
    super(scope, id, props);

    // Cognito User Pool for authentication
    const userPool = new cognito.UserPool(this, 'ExpenseUserPool', {
      userPoolName: 'expense-mng-users',
      signInAliases: true,
      autoVerifyAttributes: true,
      passwordPolicy: {
        minLength: 8,
        requireUppercase: true,
        requireLowercase: true,
        requireNumbers: true,
        requireSymbols: true,
      },
      standardAttributes: {
        fullname: {
          required: true,
          mutable: true,
        },
        email: {
          required: true,
          mutable: true,
        },
      },
      removalPolicy: RemovalPolicy.DESTROY,
    });

    // DynamoDB table references
    const expensesTable = dynamodb.Table.fromTableName(this, 'ExpensesTable', {
      tableName: 'expenses',
    });

    const businessCategoryTable = dynamodb.Table.fromTableName(this, 'BusinessCategoryTable', {
      tableName: 'business-category',
    });

    // Lambda function for API
    const apiLambda = new lambda.Function(this, 'ExpenseApiFunction', {
      runtime: lambda.Runtime.PYTHON_3_11,
      handler: 'api.handler',
      code: lambda.Code.fromAsset('../ui-code/build'),
      environment: {
        EXPENSES_TABLE_NAME: expensesTable.tableName,
        BUSINESS_CATEGORY_TABLE_NAME: businessCategoryTable.tableName,
        USER_POOL_ID: userPool.userPoolId,
        CLIENT_ID: userPool.userPoolClientId,
        REGION: cdk.Aws.REGION,
      },
      timeout: Duration.minutes(15),
      memorySize: 512,
    });

    // Grant Lambda permissions
    expensesTable.grantReadWriteData(apiLambda);
    businessCategoryTable.grantReadWriteData(apiLambda);

    // API Gateway
    const api = new apigateway.RestApi(this, 'ExpenseManagementApi', {
      restApiName: 'expense-mng-api',
      defaultCorsPreflightOptions: {
        allowOrigins: ['http://localhost:3000'], // For development
        allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
      },
      deployOptions: {
        stageName: 'prod',
      },
    });

    // Integration
    const integration = new apigateway.LambdaIntegration({
      handler: apiLambda,
    });

    // API Resources
    const expensesResource = api.root.addResource('expenses');
    expensesResource.addMethod('GET', integration);
    expensesResource.addMethod('POST', integration);

    const categoriesResource = api.root.addResource('categories');
    categoriesResource.addMethod('GET', integration);
    categoriesResource.addMethod('POST', integration);

    // Outputs
    new CfnOutput(this, 'UserPoolId', {
      value: userPool.userPoolId,
      exportName: 'UserPoolId',
    });

    new CfnOutput(this, 'UserPoolClientId', {
      value: userPool.userPoolClientId,
      exportName: 'UserPoolClientId',
    });

    new CfnOutput(this, 'ApiUrl', {
      value: api.url,
      exportName: 'ExpenseApiUrl',
    });
  }
}

const app = new cdk.App();

new ExpenseMngStack(app, 'ExpenseMngStack', {
  env: {
    account: process.env.CDK_DEFAULT_ACCOUNT,
    region: process.env.CDK_DEFAULT_REGION,
  },
});
