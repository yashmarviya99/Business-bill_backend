# Business Bill — Backend API

**Node.js · Express.js · MongoDB · Mongoose**

The backend API for **Business Bill**, a business billing, inventory, and accounting management application. It provides authentication, business data management, sales and purchase workflows, accounting operations, reports, PDF generation, and administrative user management.

> **Repository scope:** This README describes the backend source in this project. The React/Vite frontend is maintained separately and should be configured to use this API through `VITE_API_BASE_URL`.

---

## Table of Contents

- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Environment Variables](#environment-variables)
- [Run the Server](#run-the-server)
- [API Base URL](#api-base-url)
- [API Modules](#api-modules)
- [Authentication](#authentication)
- [Health Check](#health-check)
- [Frontend Integration](#frontend-integration)
- [Database Configuration](#database-configuration)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)
- [Security Notes](#security-notes)
- [Contributing](#contributing)

---

## Features

- User registration, login, logout, and token refresh.
- Password recovery using email OTP verification.
- JWT-based authentication with access and refresh tokens.
- Cookie-based and Bearer-token authentication support.
- Company, branch, and financial-year management.
- Customer, supplier, product, and account management.
- Sales, purchases, returns, delivery challans, and quotations.
- Cash book, bank book, receipts, payments, income, expenses, and journals.
- Dashboard, ledger, stock, GST, and financial reports.
- PDF generation for invoices, returns, challans, quotations, and selected reports.
- Admin user management and registration-payment review.
- Request validation, security headers, CORS configuration, and rate limiting.

## Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript server runtime |
| Express.js | REST API framework |
| MongoDB | Database |
| Mongoose | MongoDB object modeling |
| JSON Web Token (`jsonwebtoken`) | Access and refresh token handling |
| `bcryptjs` | Password hashing |
| Zod | Request/data validation |
| `helmet` | HTTP security headers |
| `cors` | Cross-origin request configuration |
| `express-rate-limit` | Request rate limiting |
| `cookie-parser` | Cookie parsing |
| Nodemailer | Email/OTP delivery |
| PDFKit | PDF document generation |
| dotenv | Environment variable loading |
| Nodemon | Development server reloads |

---

## Project Structure

```text
backend/
├── src/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── accountController.js
│   │   ├── adminController.js
│   │   ├── authController.js
│   │   ├── bankBookController.js
│   │   ├── branchController.js
│   │   ├── cashBookController.js
│   │   ├── challanController.js
│   │   ├── companyController.js
│   │   ├── customerController.js
│   │   ├── dashboardController.js
│   │   ├── employeeController.js
│   │   ├── expenseController.js
│   │   ├── financialYearController.js
│   │   ├── incomeController.js
│   │   ├── journalController.js
│   │   ├── ledgerController.js
│   │   ├── paymentController.js
│   │   ├── productController.js
│   │   ├── purchaseController.js
│   │   ├── purchaseReturnController.js
│   │   ├── quotationController.js
│   │   ├── receiptController.js
│   │   ├── reportController.js
│   │   ├── saleController.js
│   │   ├── saleReturnController.js
│   │   ├── settingController.js
│   │   ├── stockReportController.js
│   │   ├── supplierController.js
│   │   └── userController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── rateLimitMiddleware.js
│   ├── models/
│   │   ├── Account.js
│   │   ├── Branch.js
│   │   ├── Challan.js
│   │   ├── Company.js
│   │   ├── Customer.js
│   │   ├── Employee.js
│   │   ├── Expense.js
│   │   ├── FinancialYear.js
│   │   ├── Income.js
│   │   ├── InvoiceSetting.js
│   │   ├── Journal.js
│   │   ├── Payment.js
│   │   ├── Product.js
│   │   ├── Purchase.js
│   │   ├── PurchaseReturn.js
│   │   ├── Quotation.js
│   │   ├── Receipt.js
│   │   ├── RegistrationPayment.js
│   │   ├── Sale.js
│   │   ├── SaleReturn.js
│   │   ├── Stock.js
│   │   ├── Supplier.js
│   │   └── User.js
│   ├── routes/
│   │     └── ... route modules
│   ├── services/
│   │   ├── ledgerService.js
│   │   └── quotationService.js
│   ├── templates/
│   │   ├── challan/
│   │   ├── purchase/
│   │   ├── purchaseReturn/
│   │   ├── quotation/
│   │   ├── sale/
│   │   └── saleReturn/
│   ├── utils/
│   │   ├── email.js
│   │   ├── emailValidation.js
│   │   └── token.js
│   ├── validators/
│   │   └── ... request validators
│   ├── app.js
│   └── server.js
├── .env.example
├── .gitignore
├── package.json
└── package-lock.json
```

**Folder responsibilities**

- `config/` — database connection setup.
- `controllers/` — request handling and business operations.
- `middleware/` — authentication, authorization, and rate limiting.
- `models/` — Mongoose schemas and database models.
- `routes/` — API endpoint definitions.
- `services/` — reusable business logic.
- `templates/` — PDF document templates.
- `utils/` — shared utilities such as email and token helpers.
- `validators/` — request validation schemas.

---

## Prerequisites

Install the following:

- [Node.js](https://nodejs.org/) (use a currently supported LTS release).
- npm (included with Node.js).
- [MongoDB](https://www.mongodb.com/) local server or MongoDB Atlas.
- Git (recommended).

Check the installed versions:

```bash
node --version
npm --version
```

---

## Installation

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Move into the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

For a clean, lockfile-based install:

```bash
npm ci
```

Create your local environment file:

```bash
cp .env.example .env
```

On Windows Command Prompt, use:

```cmd
copy .env.example .env
```

Open `.env` and set the values for your environment before starting the server.

---

## Environment Variables

The project includes `.env.example` with the following configuration keys:

| Variable | Purpose | Example |
|---|---|---|
| `PORT` | Port used by the API server | `5000` |
| `NODE_ENV` | Runtime environment | `development` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://127.0.0.1:27017/business_bill` |
| `CLIENT_URL` | Allowed frontend origin(s); multiple comma-separated origins are supported | `http://localhost:5173` |
| `JWT_ACCESS_SECRET` | Secret used to sign access tokens | Generate a long random secret |
| `JWT_REFRESH_SECRET` | Secret used to sign refresh tokens | Generate a different long random secret |
| `JWT_ACCESS_EXPIRES_IN` | Access token lifetime | `15m` |
| `JWT_REFRESH_EXPIRES_IN` | Refresh token lifetime | `7d` |
| `COOKIE_SAME_SITE` | SameSite cookie policy | `lax` |
| `JSON_BODY_LIMIT` | Maximum JSON/form request body size | `2mb` |
| `GMAIL_USER` | Gmail account used for OTP email | Your configured email |
| `GMAIL_PASS` | Gmail App Password used for OTP email | Store privately |

The example file also contains optional SMTP settings:

```env
MAIL_HOST=
MAIL_PORT=587
MAIL_SECURE=false
MAIL_USER=
MAIL_PASS=
MAIL_FROM=
```

Use the actual mail provider configuration required by your deployment.

### Example `.env`

```env
PORT=5000
NODE_ENV=development

MONGODB_URI=mongodb://127.0.0.1:27017/business_bill
CLIENT_URL=http://localhost:5173

JWT_ACCESS_SECRET=replace_with_a_long_random_access_secret_at_least_32_characters
JWT_REFRESH_SECRET=replace_with_a_different_long_random_refresh_secret_at_least_32_characters

JWT_ACCESS_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d

COOKIE_SAME_SITE=lax
JSON_BODY_LIMIT=2mb

GMAIL_USER=
GMAIL_PASS=
```

**Important:**

- `MONGODB_URI`, `JWT_ACCESS_SECRET`, and `JWT_REFRESH_SECRET` are required by the server startup validation.
- Both JWT secrets must be at least 32 characters long.
- Use different, randomly generated values for the access and refresh secrets.
- `CLIENT_URL` is required in production.
- Never commit `.env` to GitHub.
- Never put backend secrets in frontend `VITE_` variables.

---

## Run the Server

### Development

Run with Nodemon:

```bash
npm run dev
```

### Production

Run with Node.js:

```bash
npm start
```

By default, the API uses port `5000`. If `PORT` is configured, the server uses that value.

When the database connection succeeds, the server starts listening for requests.

---

## API Base URL

Local API base URL:

```text
http://localhost:5000/api
```

Configure the React/Vite frontend with:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

For production, replace the local URL with the deployed backend API URL, for example:

```env
VITE_API_BASE_URL=https://your-backend-domain.com/api
```

The production frontend environment variable must be set in the frontend hosting provider and the frontend must be rebuilt/redeployed after changing it.

---

## API Modules

All API routes are mounted under `/api`, except the root and health-check routes.

| Module | Base endpoint | Purpose |
|---|---|---|
| Authentication | `/api/auth` | Registration, login, refresh, logout, profile, OTP password reset |
| Companies | `/api/companies` | Company setup and management |
| Branches | `/api/branches` | Branch management |
| Financial years | `/api/financial-years` | Financial-year management |
| Customers | `/api/customers` | Customer records |
| Suppliers | `/api/suppliers` | Supplier records |
| Products | `/api/products` | Product and inventory master |
| Accounts | `/api/accounts` | Account master |
| Sales | `/api/sales` | Sales transactions and invoice PDFs |
| Purchases | `/api/purchases` | Purchase transactions and PDFs |
| Sales returns | `/api/sale-returns` | Sales return transactions |
| Purchase returns | `/api/purchase-returns` | Purchase return transactions |
| Challans | `/api/challans` | Delivery challans and PDFs |
| Quotations | `/api/quotations` | Quotations and PDFs |
| Payments | `/api/payments` | Payment records |
| Cash book | `/api/cash-book` | Cash book, summary, and PDF |
| Bank book | `/api/bank-book` | Bank book, summary, and PDF |
| Receipts | `/api/receipts` | Receipt records |
| Incomes | `/api/incomes` | Income records |
| Expenses | `/api/expenses` | Expense records |
| Journals | `/api/journals` | Journal entries |
| Dashboard | `/api/dashboard` | Dashboard data |
| Ledger | `/api/ledger` | Ledger summaries/details and PDFs |
| Reports | `/api/reports` | Sales, purchases, stock, outstanding, and GST reports |
| Employees | `/api/employees` | Employee and job-in/job-out records |
| Settings | `/api/settings` | Invoice settings and financial-year closing |
| Admin | `/api/admin` | Admin user management |

### Common route patterns

Many master-data modules provide these operations:

| HTTP method | Route | Typical purpose |
|---|---|---|
| `POST` | `/` | Create a record |
| `GET` | `/` | List records |
| `GET` | `/:id` | Get one record |
| `PUT` | `/:id` | Update a record |
| `DELETE` | `/:id` | Delete a record |

Actual operations vary by module. Check the corresponding file in `src/routes/` for exact methods and paths.

### Example API requests

Health check:

```bash
curl http://localhost:5000/api/health
```

Login route:

```http
POST http://localhost:5000/api/auth/login
Content-Type: application/json
```

Example JSON structure (adapt the fields to the login validator used by this project):

```json
{
  "email": "user@example.com",
  "password": "your-password"
}
```

Authenticated request example:

```http
GET http://localhost:5000/api/customers
Authorization: Bearer YOUR_ACCESS_TOKEN
```

The API also supports access tokens from the `accessToken` cookie.

---

## Authentication

The backend uses JSON Web Tokens (JWT) for authentication.

- Access tokens are used to authenticate protected API requests.
- Refresh-token handling is available through `/api/auth/refresh`.
- Logout is handled through `/api/auth/logout`.
- Protected routes accept a Bearer access token or the `accessToken` cookie.
- Business API routes require an authenticated, active business user.
- Admin routes use admin authorization middleware.
- Suspended or inactive accounts are restricted by authentication middleware.

### Authentication endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| `POST` | `/api/auth/register` | Register a user |
| `POST` | `/api/auth/admin/register` | Admin registration |
| `POST` | `/api/auth/login` | User login |
| `POST` | `/api/auth/admin/login` | Admin login |
| `POST` | `/api/auth/refresh` | Refresh authentication |
| `POST` | `/api/auth/logout` | Logout |
| `GET` | `/api/auth/me` | Get current user |
| `POST` | `/api/auth/forgot-password` | Start password recovery |
| `POST` | `/api/auth/verify-otp` | Verify recovery OTP |
| `POST` | `/api/auth/reset-password` | Reset password |

Registration-payment routes are also available under `/api/auth`; see `src/routes/authRoutes.js` for their exact definitions.

---

## Health Check

The API provides two health-related endpoints:

| Endpoint | Description |
|---|---|
| `GET /` | Confirms that the API process is responding |
| `GET /api/health` | Reports API health and MongoDB connection state |

Test the API:

```bash
curl http://localhost:5000/
```

Test the database health:

```bash
curl http://localhost:5000/api/health
```

The `/api/health` endpoint returns a successful status when the Mongoose database connection is ready and a service-unavailable status when it is not.

---

## Frontend Integration

The frontend and backend run as separate applications.

Example local setup:

| Application | URL |
|---|---|
| React/Vite frontend | `http://localhost:5173` |
| Express backend | `http://localhost:5000` |
| API base URL | `http://localhost:5000/api` |
| Local MongoDB | `mongodb://127.0.0.1:27017/business_bill` |

Set the backend `CLIENT_URL` to the frontend origin:

```env
CLIENT_URL=http://localhost:5173
```

Set the frontend API base URL:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

The backend CORS configuration allows the configured frontend origin(s) and credentials. In production, set `CLIENT_URL` to the exact deployed frontend origin. Multiple origins can be supplied as comma-separated values.

---

## Database Configuration

The backend connects to MongoDB using Mongoose and the `MONGODB_URI` environment variable.

### Local MongoDB

```env
MONGODB_URI=mongodb://127.0.0.1:27017/business_bill
```

### MongoDB Atlas

A MongoDB Atlas URI generally looks like this:

```env
MONGODB_URI=mongodb+srv://<USERNAME>:<PASSWORD>@<CLUSTER_HOST>/<DATABASE_NAME>?retryWrites=true&w=majority
```

Replace the placeholders with your Atlas database credentials and cluster details.

1. Create a MongoDB Atlas cluster.
2. Create a database user with a strong password.
3. Configure Network Access to allow the backend host to connect.
4. Copy the connection string from Atlas.
5. Add it to the backend's private environment variables as `MONGODB_URI`.
6. Restart or redeploy the backend.
7. Verify the connection using the server logs or `/api/health`.

Do not expose the MongoDB URI in frontend code or commit it to source control.

---

## Deployment

Deploy the backend to a Node.js-compatible hosting service.

### Production environment configuration

Set these environment variables in your hosting provider:

- `NODE_ENV=production`
- `PORT` (if required by the host)
- `MONGODB_URI`
- `CLIENT_URL`
- `JWT_ACCESS_SECRET`
- `JWT_REFRESH_SECRET`
- `JWT_ACCESS_EXPIRES_IN`
- `JWT_REFRESH_EXPIRES_IN`
- `COOKIE_SAME_SITE`
- Email/SMTP variables if password-recovery email is enabled.

Use the provider's required port configuration. Do not rely on a committed `.env` file in production.

### Deployment checklist

- [ ] Install dependencies using `npm ci`.
- [ ] Set `NODE_ENV=production`.
- [ ] Configure a production MongoDB URI.
- [ ] Generate two strong, different JWT secrets (at least 32 characters each).
- [ ] Set `CLIENT_URL` to the exact frontend origin.
- [ ] Configure email/SMTP credentials if OTP email is required.
- [ ] Configure cookie policy for the production frontend/backend domain arrangement.
- [ ] Enable HTTPS.
- [ ] Verify `/` and `/api/health`.
- [ ] Test login, refresh, logout, and protected API routes.
- [ ] Review server logs without exposing secrets or personal data.

---

## Troubleshooting

| Problem | Possible cause | What to check |
|---|---|---|
| Server does not start | Missing environment variables | Confirm `MONGODB_URI`, `JWT_ACCESS_SECRET`, and `JWT_REFRESH_SECRET` are set |
| JWT secret validation error | Secret is shorter than 32 characters | Generate a longer random secret |
| MongoDB connection fails | Invalid URI or database/network issue | Check `MONGODB_URI`, Atlas credentials, and Network Access |
| CORS error in browser | Frontend origin is not allowed | Set `CLIENT_URL` to the exact frontend origin |
| Protected endpoint returns `401` | Missing, expired, or invalid access token | Check Bearer token/cookie and refresh flow |
| Protected endpoint returns `403` | Account is inactive/suspended or role is not allowed | Check user status and route authorization |
| OTP email is not received | Email settings are missing or incorrect | Check Gmail App Password or SMTP configuration |
| PDF endpoint fails | Invalid request data or server-side PDF generation error | Check API response and backend logs |
| Request body rejected | Payload exceeds configured limit | Review `JSON_BODY_LIMIT` |

For debugging, inspect the terminal logs and browser Developer Tools → Network tab. Never share access tokens, refresh tokens, passwords, or database connection strings in bug reports.

---

## Security Notes

- Keep `.env` files out of Git. The project `.gitignore` excludes `.env` and related environment files.
- Use strong, unique JWT secrets of at least 32 characters.
- Never expose MongoDB credentials or JWT secrets to the frontend.
- Use HTTPS in production.
- Configure CORS with specific trusted frontend origins.
- Keep MongoDB Network Access restricted to the backend's required network.
- Do not disable authentication or authorization middleware to work around API errors.
- Validate and authorize requests on the server; frontend-only access restrictions are not security controls.
- Avoid logging passwords, tokens, email credentials, or sensitive business records.
- Keep dependencies updated and review security advisories.

---

## Available Scripts

Run these commands from the `backend/` directory:

| Command | Description |
|---|---|
| `npm run dev` | Starts the API using Nodemon |
| `npm start` | Starts the API using Node.js |

---

## Contributing

Contributions and improvements are welcome.

1. Fork the repository.
2. Create a feature branch:

   ```bash
   git checkout -b feature/your-feature-name
   ```

3. Make your changes and test the affected API routes.
4. Commit your changes:

   ```bash
   git add .
   git commit -m "Describe your changes"
   ```

5. Push your branch:

   ```bash
   git push origin feature/your-feature-name
   ```

6. Open a pull request with a clear description and testing notes.

---

<p align="center">
  <strong>Business Bill Backend</strong><br>
  <sub>Secure API for Billing · Inventory · Accounting</sub>
</p>
#   B u s i n e s s - b i l l _ b a c k e n d  
 