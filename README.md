# NoticeHub — Digital Notice System
### MScIT Final Year Project | Full Stack

---

## Tech Stack

| Layer      | Technology                              |
|------------|-----------------------------------------|
| Frontend   | React.js, React Router, Custom Hooks    |
| Backend    | Node.js, Express.js (Service + MVC)     |
| Database   | MongoDB + Mongoose                      |
| Email      | Nodemailer + Gmail SMTP                 |
| WhatsApp   | Twilio WhatsApp Business API            |
| Auth       | JWT (JSON Web Tokens)                   |
| Scheduler  | node-cron (scheduled notices)           |

---

## Project Structure

```
noticehub-v2/
├── backend/
│   ├── config/          # emailConfig.js, twilioConfig.js
│   ├── models/          # User.js, Notice.js, Group.js
│   ├── services/        # ALL business logic
│   ├── controllers/     # req/res only
│   ├── routes/          # path + method + middleware
│   ├── middleware/      # authMiddleware.js
│   ├── server.js
│   ├── seed.js
│   └── .env.example
│
└── frontend/
    └── src/
        ├── utils/       # axiosInstance, helpers
        ├── services/    # ALL API calls
        ├── hooks/       # ALL state logic
        ├── context/     # AuthContext
        ├── components/  # pure UI components
        ├── pages/       # thin page assemblers
        └── styles/      # global.css
```

---

## Quick Start

### Step 1 — Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env`:
```env
MONGO_URI=mongodb://localhost:27017/noticehub
JWT_SECRET=any_long_random_string
EMAIL_USER=your_gmail@gmail.com
EMAIL_PASS=your_16_char_app_password
TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxx
TWILIO_AUTH_TOKEN=your_auth_token
TWILIO_WHATSAPP_FROM=whatsapp:+14155238886
CLIENT_URL=http://localhost:3000
```

### Step 2 — Seed Sample Data

```bash
node seed.js
```

### Step 3 — Start Backend

```bash
npm run dev
# Runs on http://localhost:5000
```

### Step 4 — Frontend Setup

```bash
cd ../frontend
npm install
npm start
# Runs on http://localhost:3000
```

---

## Login Credentials

| Role    | Email                 | Password   |
|---------|-----------------------|------------|
| Admin   | admin@noticehub.com   | admin123   |
| Student | rahul@student.edu     | student123 |
| Student | priya@student.edu     | student123 |

---

## Architecture Pattern

### Backend — Service + MVC
```
Route → Controller → Service → Model
         (req/res)   (logic)   (DB)
```

### Frontend — Service + Hooks
```
Page → Hook → Service → axiosInstance → API
      (state) (calls)
```

---

*NoticeHub — MScIT Final Year Project*
