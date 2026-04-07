# NoticeHub Backend — Service + MVC Pattern
### MScIT Final Year Project

---

## Architecture Pattern

```
Request → Route → Controller → Service → Model → Database
                      ↑             ↑
               (req/res only)  (all logic)
```

| Layer          | Responsibility                                      |
|----------------|-----------------------------------------------------|
| **Route**      | Only maps HTTP method + path to a controller method |
| **Controller** | Only reads req, calls service, sends res            |
| **Service**    | All business logic (DB queries, email, WhatsApp)    |
| **Model**      | Schema definition only                              |
| **Middleware** | JWT auth, role guards                               |
| **Config**     | External client setup (Nodemailer, Twilio)          |

---

## Folder Structure

```
backend/
├── config/
│   ├── emailConfig.js          # Nodemailer transporter (setup only)
│   └── twilioConfig.js         # Twilio client (setup only)
│
├── models/
│   ├── User.js                 # User schema + password hashing
│   ├── Notice.js               # Notice schema + delivery log
│   └── Group.js                # Recipient group schema
│
├── services/                   ← ALL BUSINESS LOGIC LIVES HERE
│   ├── authService.js          # register, login, getMyProfile
│   ├── noticeService.js        # create, send, resend, save, stats, cron
│   ├── emailService.js         # sendSingleEmail, sendBulkEmails
│   ├── whatsappService.js      # sendSingleWhatsApp, sendBulkWhatsApp
│   ├── userService.js          # getAllUsers, updatePreferences, delete
│   └── groupService.js         # createGroup, updateMembers, delete
│
├── controllers/                ← ONLY req/res, delegates to services
│   ├── authController.js
│   ├── noticeController.js
│   ├── userController.js
│   └── groupController.js
│
├── routes/                     ← ONLY path + method + middleware
│   ├── authRoutes.js
│   ├── noticeRoutes.js
│   ├── userRoutes.js
│   └── groupRoutes.js
│
├── middleware/
│   └── authMiddleware.js       # protect (JWT), adminOnly (role guard)
│
├── server.js                   # Express app + cron
├── seed.js                     # Sample data
└── .env.example
```

---

## Setup

```bash
npm install
cp .env.example .env
# Fill in .env valuesnode seed.js
node seed.js        # create sample data
npm run dev         # start with nodemon
```

---

## API Endpoints

### Auth
| Method | Endpoint           | Access  |
|--------|--------------------|---------|
| POST   | /api/auth/register | Public  |
| POST   | /api/auth/login    | Public  |
| GET    | /api/auth/me       | Private |

### Notices
| Method | Endpoint               | Access      |
|--------|------------------------|-------------|
| GET    | /api/notices           | Private     |
| POST   | /api/notices           | Admin/Staff |
| GET    | /api/notices/stats     | Admin/Staff |
| GET    | /api/notices/:id       | Private     |
| POST   | /api/notices/:id/resend| Admin/Staff |
| POST   | /api/notices/:id/save  | Private     |

### Users
| Method | Endpoint                | Access      |
|--------|-------------------------|-------------|
| GET    | /api/users              | Admin       |
| GET    | /api/users/:id          | Admin       |
| PATCH  | /api/users/preferences  | Private     |
| DELETE | /api/users/:id          | Admin       |

### Groups
| Method | Endpoint                | Access      |
|--------|-------------------------|-------------|
| GET    | /api/groups             | Private     |
| GET    | /api/groups/:id         | Private     |
| POST   | /api/groups             | Admin       |
| PATCH  | /api/groups/:id/members | Admin       |
| DELETE | /api/groups/:id         | Admin       |

---

## Seed Credentials

| Role    | Email                  | Password    |
|---------|------------------------|-------------|
| Admin   | admin@noticehub.com    | admin123    |
| Student | rahul@student.edu      | student123  |
| Student | priya@student.edu      | student123  |

---

*NoticeHub — Digital Notice System | MScIT Final Year Project*
