# 🚀 Quick Start Guide

Get your Pharmacy Management System running in 3 minutes!

## Step 1: Install Dependencies (2 minutes)

Open Command Prompt or PowerShell and navigate to the project folder:

```bash
cd path\to\alice
npm install
```

Wait for installation to complete. You'll see:
```
added XXX packages in Xs
```

## Step 2: Start JSON Server (Terminal 1)

Keep this terminal open:

```bash
npm run server
```

You'll see:
```
JSON Server is running
Resources
http://localhost:5000/medicines
```

✅ **Leave this running!**

## Step 3: Start React App with Vite (Terminal 2)

Open a **NEW** terminal window and run:

```bash
npm run dev
```

The app will automatically open in your browser at:
```
http://localhost:3000
```

You'll see Vite output like:
```
  VITE v4.4.9  ready in XXX ms

  ➜  Local:   http://localhost:3000/
  ➜  press h to show help
```

## ✅ You're Done!

Both applications are now running:
- **Frontend**: http://localhost:3000 (Vite + React)
- **Backend**: http://localhost:5000 (JSON Server API)

## ✅ You're Done!

Both applications are now running:
- **Frontend**: http://localhost:3000 (React App)
- **Backend**: http://localhost:5000 (JSON Server API)

## 📖 What to Try

1. **Dashboard** → View inventory overview and statistics
2. **Inventory** → Add, edit, or delete medicines
3. **Billing & Sales** → Create bills and update stock

## 🆘 Troubleshooting

### Ports Already in Use?

If you get an error about ports in use:

**Windows:**
```bash
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

**macOS/Linux:**
```bash
lsof -ti :5000 | xargs kill -9
```

### App Not Loading?

1. Check both terminals are running
2. Clear browser cache (Ctrl+Shift+Delete)
3. Refresh page (F5)

### See the Full Documentation

Open [README.md](README.md) for complete guide

## 📚 File Structure

```
alice/
├── src/
│   ├── components/     ← UI Components
│   ├── pages/         ← Page Components
│   ├── services/      ← API Functions
│   ├── context/       ← State Management
│   ├── styles/        ← CSS Styles
│   └── App.jsx        ← Main App
├── public/
│   └── index.html     ← HTML Template
├── db.json           ← Database
├── package.json      ← Dependencies
└── README.md         ← Full Documentation
```

## 🎯 Key Features

✨ **Dashboard** - See inventory stats and alerts
✨ **Inventory Mgmt** - Add/Edit/Delete medicines
✨ **Billing System** - Create bills and track sales
✨ **Alerts** - Low stock & expiry notifications
✨ **Search & Filter** - Find medicines quickly
✨ **Export CSV** - Download inventory reports
✨ **Responsive** - Works on mobile & tablet

## 💡 Tips

- Medicines with stock below threshold show red badge
- Medicines expiring soon show yellow badge
- All medicines expire in demo (check expiry dates)
- Hover over status badges for details
- Use Ctrl+Shift+I (F12) to open developer tools

Enjoy managing your pharmacy! 💊
