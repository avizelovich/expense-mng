# Expense Management Web Application

A web application for managing expense categories and viewing expense data with AWS Cognito authentication.

## Project Structure

```
expense-mng/
├── cd-code/           # AWS CDK infrastructure
├── ui-code/           # React web application
└── README.md           # This file
```

## Features

### Phase 1: Authentication Only
- **Cognito Login**: User authentication using AWS Cognito
- **Secure Access**: Protected routes require authentication
- **User Profile**: Basic user information display

### Future Phases
- **Expense Dashboard**: View and manage expenses
- **Category Management**: Add/edit/remove business categories
- **Reports**: Generate expense reports by category/time

## Technology Stack

- **Frontend**: React with modern UI components
- **Backend**: AWS CDK for infrastructure
- **Authentication**: AWS Cognito
- **Database**: DynamoDB (existing tables)
- **Deployment**: GitHub Actions

## Getting Started

1. **Setup Development**:
   ```bash
   cd cd-code
   npm install
   ```

2. **Setup UI Development**:
   ```bash
   cd ui-code
   npm install
   npm start
   ```

3. **Deploy Infrastructure**:
   ```bash
   cd cd-code
   cdk deploy
   ```

## Architecture

```
┌─────────────────┐
│   React App     │
│                 │
│   Cognito Auth  │
│                 │
│   API Gateway    │
│                 │
│   Lambda Functions│
│                 │
│   DynamoDB       │
└─────────────────┘
```
