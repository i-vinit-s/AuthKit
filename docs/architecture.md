# AuthKit Architecture

## Overview

AuthKit is an open-source authentication platform built with Node.js, Express, MongoDB, JWT, OAuth, and MFA.

The system is designed around a modular architecture that separates routing, business logic, data access, validation, and infrastructure concerns.

---

# High-Level Architecture

```txt
Client Application
        │
        ▼
     Express API
        │
 ┌──────┼──────┐
 ▼      ▼      ▼
Routes Services Repositories
        │
        ▼
     MongoDB
```

---

# Project Structure

```txt
src/
├── config/
├── middleware/
├── repositories/
├── routes/
├── services/
├── templates/
│   └── emails/
├── utils/
├── validators/
├── app.js
└── server.js
```

---

# Layer Responsibilities

## Routes

Routes are responsible for:

* Request handling
* Response formatting
* Validation execution
* Calling services

Routes should not contain business logic.

Example:

```txt
POST /auth/login
```

Route:

```txt
Validate Request
        ↓
Call Auth Service
        ↓
Return Response
```

---

## Services

Services contain business logic.

Examples:

```txt
auth.service.js
jwt.service.js
mfa.service.js
email.service.js
api-key.service.js
```

Responsibilities:

* Authentication workflows
* Token generation
* MFA verification
* Email delivery
* API key generation

---

## Repositories

Repositories are the only layer that directly interacts with MongoDB.

Examples:

```txt
user.repository.js
session.repository.js
api-key.repository.js
oauth.repository.js
```

Responsibilities:

* Database queries
* Inserts
* Updates
* Deletes

Services should never directly access MongoDB collections.

---

## Validators

Validation is handled using Zod.

Examples:

```txt
auth.validator.js
user.validator.js
```

Responsibilities:

* Request validation
* Type safety
* Input sanitization

---

# Authentication Architecture

## Registration Flow

```txt
User
 ↓
POST /auth/register
 ↓
Validate Request
 ↓
Hash Password (Argon2)
 ↓
Create User
 ↓
Generate Verification Token
 ↓
Send Verification Email
 ↓
Return Success
```

---

## Email Verification Flow

```txt
User Clicks Link
 ↓
GET /auth/verify-email/:token
 ↓
Validate Token
 ↓
Mark Email Verified
 ↓
Send Welcome Email
 ↓
Success
```

---

## Login Flow

```txt
Email + Password
 ↓
Validate Credentials
 ↓
Generate Access Token
 ↓
Generate Refresh Token
 ↓
Create Session
 ↓
Return Tokens
```

---

# JWT Architecture

## Access Token

Purpose:

```txt
API Authentication
```

Contains:

```json
{
  "sub": "user_id",
  "email": "user@example.com",
  "roles": [],
  "permissions": [],
  "type": "access"
}
```

Expiration:

```txt
15 Minutes
```

---

## Refresh Token

Purpose:

```txt
Token Renewal
```

Contains:

```json
{
  "sub": "user_id",
  "tokenFamily": "uuid",
  "type": "refresh"
}
```

Expiration:

```txt
7 Days
```

---

# Session Architecture

Every login creates a session.

Stored in:

```txt
sessions
```

Structure:

```json
{
  "userId": "...",
  "tokenFamily": "...",
  "tokenHash": "...",
  "userAgent": "...",
  "ipAddress": "...",
  "isRevoked": false
}
```

Benefits:

* Device tracking
* Session revocation
* Refresh token rotation
* Logout from all devices

---

# Google OAuth Architecture

Flow:

```txt
User
 ↓
Google Login
 ↓
Google Callback
 ↓
Find/Create User
 ↓
Generate Tokens
 ↓
Create Session
 ↓
Return Tokens
```

Provider:

```txt
Google OAuth 2.0
```

Implementation:

```txt
Passport.js
passport-google-oauth20
```

---

# MFA Architecture

Implementation:

```txt
TOTP (RFC 6238)
```

Libraries:

```txt
speakeasy
qrcode
```

Flow:

```txt
Setup MFA
 ↓
Generate Secret
 ↓
Generate QR Code
 ↓
Scan With Authenticator
 ↓
Verify Token
 ↓
Enable MFA
```

---

## MFA Login Flow

```txt
Email + Password
 ↓
MFA Enabled?
 ├── No
 │     ↓
 │   Login
 │
 └── Yes
       ↓
Challenge Token
       ↓
Verify TOTP
       ↓
Generate Tokens
```

---

# API Key Architecture

API keys are generated once and never stored in plaintext.

Structure:

```json
{
  "userId": "...",
  "name": "Production",
  "keyHash": "...",
  "lastUsedAt": null
}
```

Security:

```txt
Raw Key
 ↓
SHA256 Hash
 ↓
Stored In Database
```

---

# Email Architecture

Provider:

```txt
Resend
```

Templates:

```txt
Verification Email
Password Reset Email
Welcome Email
Magic Link Email (planned)
```

Location:

```txt
src/templates/emails/
```

---

# Security Measures

## Password Hashing

Algorithm:

```txt
Argon2id
```

---

## MFA

Implementation:

```txt
Time-Based One-Time Passwords
```

---

## Token Rotation

Refresh tokens are rotated through session tracking.

---

## Email Verification

Users must verify ownership of their email address.

---

## API Key Hashing

API keys are never stored in plaintext.

---

# Database Collections

```txt
users
sessions
verification_tokens
password_reset_tokens
api_keys
oauth_accounts
audit_logs
```

---

# Future Architecture

Planned additions:

```txt
Magic Links
Webhooks
Node SDK
Dashboard
Passkeys (WebAuthn)
Device Trust
```

---

# Design Principles

* Security First
* Separation of Concerns
* Stateless Authentication
* Modular Services
* Production-Oriented Architecture
* Open Source Friendly
* Developer Experience Focused

```
```
