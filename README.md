# 🔐 AuthKit

AuthKit is an open-source authentication platform for Node.js applications, inspired by Auth0 and Clerk. It provides secure authentication, session management, multi-factor authentication, OAuth login, magic link authentication, API keys, email verification, password recovery, and developer-friendly APIs.

![License](https://img.shields.io/badge/license-MIT-blue.svg)

> Built with Node.js, Express, MongoDB, JWT, Google OAuth, MFA, and Resend.


---

## ✨ Features

### Authentication

* User Registration
* User Login
* Magic Link Authentication
* JWT Access Tokens
* Refresh Token Rotation
* Secure Logout
* Protected Routes
* Session Management

### Security

* Password Hashing with Argon2
* Multi-Factor Authentication (TOTP)
* Backup Recovery Codes
* Email Verification
* Password Reset
* API Key Management
* Audit Logging

### OAuth

* Google OAuth 2.0 Login

### Magic Links

```txt
Enter Email
↓
Receive Magic Link
↓
Click Link
↓
JWT Tokens
```

### Email

* Verification Emails
* Password Reset Emails
* Welcome Emails
* Resend Integration
* Custom Email Templates

### Developer Experience

* REST API
* MongoDB Storage
* Modular Architecture
* Open Source
* Production-Oriented Structure

---

## 🛠 Tech Stack

| Technology   | Purpose           |
| ------------ | ----------------- |
| Node.js      | Runtime           |
| Express.js   | API Framework     |
| MongoDB      | Database          |
| JWT          | Authentication    |
| Argon2       | Password Hashing  |
| Passport.js  | OAuth             |
| Google OAuth | Social Login      |
| Speakeasy    | MFA/TOTP          |
| QRCode       | MFA QR Generation |
| Resend       | Email Delivery    |
| Zod          | Validation        |

---

## 📂 Project Structure

```txt
src
├── config
├── middleware
├── repositories
├── routes
├── services
├── templates
│   └── emails
├── utils
├── validators
├── app.js
└── server.js
```

---

## 🚀 Getting Started

### Clone Repository

```bash
git clone https://github.com/your-username/authkit.git
cd authkit
```

### Install Dependencies

```bash
npm install
```

### Create Environment File

Create a `.env` file from `.env.example`

```env
PORT=3001

NODE_ENV=development

MONGO_URI=
REDIS_URL=

ACCESS_TOKEN_SECRET=
REFRESH_TOKEN_SECRET=
ENCRYPTION_KEY=

GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
GOOGLE_CALLBACK_URL=

RESEND_API_KEY=
EMAIL_FROM=
```

### Start Development Server

```bash
npm run dev
```

---

## 🔑 Authentication Flow

### Email & Password

```txt
Register
↓
Verify Email
↓
Login
↓
Access Token
↓
Refresh Token
```

### Google OAuth

```txt
Google Login
↓
OAuth Callback
↓
JWT Tokens
```

### MFA

```txt
Login
↓
MFA Challenge
↓
Authenticator Code
↓
Access Granted
```

---

## 📚 API Endpoints

### Authentication

| Method | Endpoint                    |
| ------ | --------------------------- |
| POST   | /auth/register              |
| POST   | /auth/login                 |
| POST   | /auth/magic-link            |
| GET    | /auth/magic-link/:token     |
| POST   | /auth/refresh               |
| POST   | /auth/logout                |
| GET    | /auth/verify-email/:token   |
| POST   | /auth/forgot-password       |
| POST   | /auth/reset-password/:token |

### OAuth

| Method | Endpoint              |
| ------ | --------------------- |
| GET    | /auth/google          |
| GET    | /auth/google/callback |

### User

| Method | Endpoint           |
| ------ | ------------------ |
| GET    | /user/me           |
| GET    | /user/sessions     |
| DELETE | /user/sessions/:id |
| DELETE | /user/sessions     |

### MFA

| Method | Endpoint          |
| ------ | ----------------- |
| POST   | /mfa/setup        |
| POST   | /mfa/verify-setup |
| POST   | /mfa/verify       |
| POST   | /mfa/disable      |

### API Keys

| Method | Endpoint      |
| ------ | ------------- |
| POST   | /api-keys     |
| GET    | /api-keys     |
| DELETE | /api-keys/:id |

---

## 🔒 Security Features

* JWT Authentication
* Refresh Token Rotation
* Argon2 Password Hashing
* TOTP Multi-Factor Authentication
* Session Management
* API Key Hashing
* Email Verification
* Password Reset
* Secure OAuth Integration
* One-Time Magic Link Authentication

---

## 🗺 Roadmap

### Current

* [x] JWT Authentication
* [x] Refresh Tokens
* [x] Session Management
* [x] Google OAuth
* [x] MFA
* [x] API Keys
* [x] Email Verification
* [x] Password Reset
* [x] Resend Integration
* [x] Magic Link Authentication

### Planned

* [ ] Webhooks
* [ ] Node.js SDK
* [ ] Dashboard UI
* [ ] Audit Log Viewer
* [ ] Device Trust
* [ ] Passkeys (WebAuthn)

---

## 🤝 Contributing

Contributions, bug reports, feature requests, and pull requests are welcome.

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to your fork
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License.

---

## ⭐ Support

If you find this project useful, consider giving it a star on GitHub.
