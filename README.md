
# CompIQ Backend

I have used Gemini CLI tool to make this documentation

## Description

This is the backend for CompIQ, a payroll management system. It provides a RESTful API for managing users, and payrolls.

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root directory and add the following environment variables:

   ```
    PORT=8080
    MONGO_URI=mongodb+srv://admin:admin@personal.7hjtkmv.mongodb.net/payroll
    JWT_SECRET=secret123
   ```

4. Start the server:
    ```bash
    npm run dev
    ```
## API Endpoints

### Authentication

- `POST /api/auth/register`: Register a new user.
- `POST /api/auth/login`: Login a user.

### Payroll

- `POST /api/payroll`: Create a new payroll.
- `GET /api/payroll`: Get all payrolls.
- `PUT /api/payroll/:id`: Update a payroll.
- `DELETE /api/payroll/:id`: Delete a payroll.
- `POST /api/payroll/netpay`: Calculate net pay.
- `GET /api/payroll/anomalies`: Detect anomalies in payroll data.


## Environment Variables

- `PORT`: The port on which the server will run.
- `MONGO_URI`: The connection string for the MongoDB database.
- `JWT_SECRET`: The secret key for signing JWT tokens.

## Credentials

- By default I have disabled the admin option to prevent any one from being an admin.

- Admin creds - shagun199@gmail.com - Real@1902.
