# NoticeHub Frontend — Service + Hooks Pattern
### MScIT Final Year Project

---

## Architecture Pattern

```
Page → Custom Hook → Service → axiosInstance → Backend API
         ↑               ↑
   (state logic)   (API calls only)
```

| Layer            | Responsibility                                         |
|------------------|--------------------------------------------------------|
| **Page**         | Assemble components, call hooks, handle navigation     |
| **Component**    | Pure UI rendering, receives props only                 |
| **Hook**         | State management, data fetching, business logic        |
| **Service**      | All API calls (axios), returns raw data                |
| **Context**      | Global auth state (user, login, logout)                |
| **Utils**        | Axios instance, helper functions, constants            |

---

## Folder Structure

```
frontend/src/
├── utils/
│   ├── axiosInstance.js        # Axios with JWT interceptor
│   └── helpers.js              # getInitials, timeAgo, constants
│
├── services/                   ← ALL API CALLS LIVE HERE
│   ├── authService.js          # login, logout, getMyProfile
│   ├── noticeService.js        # getAllNotices, createNotice, resend, save
│   ├── userService.js          # getAllUsers, updatePreferences, delete
│   └── groupService.js         # getAllGroups, createGroup, delete
│
├── hooks/                      ← ALL STATE + DATA LOGIC LIVES HERE
│   ├── useAuth.js              # consumes AuthContext
│   ├── useNotices.js           # notice list state + actions
│   ├── useDashboardStats.js    # admin stats state
│   ├── useGroups.js            # groups state + actions
│   └── useUsers.js             # users state + actions
│
├── context/
│   └── AuthContext.js          # global user state
│
├── components/
│   ├── common/
│   │   ├── Sidebar.js          # shared navigation
│   │   ├── NoticeCard.js       # reusable notice item
│   │   └── UI.js               # Spinner, EmptyState, StatCard, FilterBar, Toggle
│   ├── admin/
│   │   ├── StatsGrid.js        # dashboard stat cards
│   │   ├── ChannelPerformance.js # delivery bar charts
│   │   ├── DeliveryLog.js      # delivery log table
│   │   └── ComposeForm.js      # notice compose form
│   └── user/
│       ├── HeroBanner.js       # student welcome banner
│       ├── NotificationPrefs.js# channel toggle panel
│       └── RecentActivity.js   # recent delivery activity
│
├── pages/
│   ├── LoginPage.js
│   ├── admin/
│   │   ├── AdminDashboardPage.js
│   │   ├── AdminNoticesPage.js
│   │   ├── ComposeNoticePage.js
│   │   ├── AdminRecipientsPage.js
│   │   └── AdminGroupsPage.js
│   └── user/
│       └── UserNoticesPage.js
│
├── styles/
│   └── global.css              # full design system
│
├── App.js                      # routes + guards
└── index.js
```

---

## Setup

```bash
cd frontend
npm install
npm start
```

Frontend runs on `http://localhost:3000`
Proxies API calls to `http://localhost:5000`

---

## Routes

| Path               | Access       | Page                  |
|--------------------|--------------|-----------------------|
| /login             | Public       | LoginPage             |
| /admin             | Admin/Staff  | AdminDashboardPage    |
| /admin/notices     | Admin/Staff  | AdminNoticesPage      |
| /admin/compose     | Admin/Staff  | ComposeNoticePage     |
| /admin/recipients  | Admin/Staff  | AdminRecipientsPage   |
| /admin/groups      | Admin/Staff  | AdminGroupsPage       |
| /notices           | Student      | UserNoticesPage       |

---

*NoticeHub — Digital Notice System | MScIT Final Year Project*
