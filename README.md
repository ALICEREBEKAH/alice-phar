# 💊 Pharmacy Management System

A complete, functional React.js-based pharmacy management system with inventory tracking, billing, and alerts.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation & Setup](#installation--setup)
- [Running the Application](#running-the-application)
- [How to Use](#how-to-use)
- [API Endpoints](#api-endpoints)
- [Database Schema](#database-schema)
- [Features Overview](#features-overview)
- [Troubleshooting](#troubleshooting)
- [Deployment](#deployment)

## ✨ Features

### Core Features
- **Dashboard**: Real-time overview of inventory with statistics
- **Inventory Management**: Add, edit, delete medicines with validation
- **Billing System**: Create bills, manage sales, and update inventory
- **Stock Alerts**: Low stock and expiry notifications with visual indicators
- **Search & Filter**: Find medicines by name, category, or manufacturer
- **CSV Export**: Export inventory reports as CSV files
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile

### Advanced Features
- Low stock warnings with color-coded badges
- Expiry date notifications (medicines expiring within 30 days)
- Expired medicine alerts
- Real-time inventory updates
- Form validation with error messages
- Loading states and error handling
- Toast notifications for user actions
- Confirmation dialogs for delete operations

## 🛠️ Tech Stack

### Frontend
- **React 18.2.0** - UI framework
- **React Router v6** - Navigation
- **Vite 4.4.9** - Build tool & dev server
- **CSS Modules** - Styling (scoped CSS)
- **Context API** - State management
- **Fetch API** - HTTP requests

### Backend
- **JSON Server** - Mock REST API
- **Node.js** - Runtime environment

## 📁 Project Structure

```
pharmacy-management-system/
├── public/
│   └── index.html                 # Main HTML file
├── src/
│   ├── components/
│   │   ├── AlertBanner.jsx       # Alert notifications
│   │   ├── Billing.jsx           # Billing interface
│   │   ├── MedicineForm.jsx      # Add/edit medicine form
│   │   └── StockTable.jsx        # Inventory table
│   ├── pages/
│   │   ├── Dashboard.jsx         # Main dashboard
│   │   ├── Inventory.jsx         # Inventory management
│   │   └── Sales.jsx             # Billing page
│   ├── services/
│   │   └── api.js                # API functions
│   ├── context/
│   │   └── MedicineContext.jsx   # Global state management
│   ├── styles/
│   │   ├── index.css             # Global styles
│   │   ├── App.module.css
│   │   ├── Dashboard.module.css
│   │   ├── Inventory.module.css
│   │   ├── Sales.module.css
│   │   ├── MedicineForm.module.css
│   │   ├── AlertBanner.module.css
│   │   ├── StockTable.module.css
│   │   └── Billing.module.css
│   ├── App.jsx                   # Main app component
│   └── index.js                  # Entry point
├── db.json                        # JSON Server database
├── package.json                   # Dependencies
└── README.md                      # This file
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm (v6 or higher)

### Step 1: Clone or Navigate to Project
```bash
cd path/to/alice
```

### Step 2: Install Dependencies
```bash
npm install
```

This will install:
- `react` and `react-dom`
- `react-router-dom`
- `react-scripts`
- `json-server`

### Step 3: Verify Installation
```bash
npm --version
node --version
```

## 🏃 Running the Application

The application requires **two terminals** - one for the React app and one for the JSON Server.

### Terminal 1: Start JSON Server (API)
```bash
npm run server
```

Expected output:
```
  \\  |  /
    \\|/
  --+--+--
    /|\\
  //  |  \\

 JSON Server is running

 Resources
 http://localhost:5000/medicines

 Home
 http://localhost:5000
```

The API will be available at: `http://localhost:5000`

### Terminal 2: Start React Application
```bash
npm run dev
```

The application will:
- Compile with Vite
- Open browser automatically at `http://localhost:3000`
- Show hot-reload updates
- Display Vite startup message

Expected output:
```
  VITE v4.4.9  ready in XXX ms

  ➜  Local:   http://localhost:3000/
  ➜  press h to show help
```

**IMPORTANT**: Keep both terminals running. If you close either one, the application won't work properly.

## 📖 How to Use

### Dashboard Page
1. Navigate to "Dashboard" from the navigation bar
2. View summary statistics:
   - Total medicines in inventory
   - Number of low stock items
   - Medicines expiring soon (within 30 days)
   - Expired medicines
   - Total inventory value
   - Total units in stock
3. See color-coded alerts for:
   - Low stock (red) - medicines below threshold
   - Expiring soon (yellow) - medicines expiring within 30 days
   - Expired (dark red) - medicines past expiry date
4. View complete inventory table with search/filter

### Inventory Management Page
1. Navigate to "Inventory" from navigation
2. **Add New Medicine**:
   - Click "+ Add New Medicine" button
   - Fill in all required fields (marked with *)
   - Form validates:
     - Medicine name (required)
     - Category (required)
     - Price > 0
     - Stock >= 0
     - Expiry date not in past
     - Manufacturer (required)
     - Low stock threshold >= 0
   - Click "Add Medicine"
   - Success notification appears

3. **Edit Medicine**:
   - Click the edit button (✏️) in the table
   - Form appears with current data
   - Modify fields as needed
   - Click "Update Medicine"

4. **Delete Medicine**:
   - Click delete button (🗑️) in the table
   - Confirmation dialog appears
   - Click "Yes" to confirm or "No" to cancel

5. **Search & Filter**:
   - Use search box to find by name or manufacturer
   - Use category dropdown to filter by category
   - Results update in real-time

6. **Export Inventory**:
   - Click "📥 Export as CSV"
   - File downloads as `pharmacy-inventory.csv`
   - Open in Excel/Sheets for analysis

### Billing & Sales Page
1. Navigate to "Billing & Sales" from navigation
2. **Enter Customer Details**:
   - Enter customer name (required)
   - Optionally enter customer phone

3. **Add Items to Bill**:
   - Select medicine from dropdown
   - Enter quantity (must be <= available stock)
   - Click "Add to Cart"
   - Item appears in bill summary

4. **Manage Cart**:
   - Update quantities using input fields
   - Remove items using "Remove" button
   - See real-time total calculations

5. **Generate Bill**:
   - Verify customer name is entered
   - Click "Generate Bill & Print"
   - Bill is displayed in popup
   - Print dialog opens
   - Stock automatically updates after bill generation

## 🔌 API Endpoints

All endpoints communicate with JSON Server at `http://localhost:5000`

### Medicines

#### Get All Medicines
```bash
GET /medicines
```
Returns array of all medicines

#### Get Single Medicine
```bash
GET /medicines/:id
```

#### Add New Medicine
```bash
POST /medicines
Content-Type: application/json

{
  "name": "Medicine Name",
  "category": "Category",
  "price": 10.99,
  "stock": 50,
  "expiryDate": "2025-12-31",
  "manufacturer": "Manufacturer Name",
  "lowStockThreshold": 20
}
```

#### Update Medicine
```bash
PUT /medicines/:id
Content-Type: application/json

{
  "name": "Updated Name",
  "category": "Category",
  "price": 10.99,
  "stock": 45,
  "expiryDate": "2025-12-31",
  "manufacturer": "Manufacturer",
  "lowStockThreshold": 20
}
```

#### Delete Medicine
```bash
DELETE /medicines/:id
```

## 📊 Database Schema

### Medicines Collection

```json
{
  "id": 1,
  "name": "Paracetamol",
  "category": "Pain Relief",
  "price": 5.99,
  "stock": 150,
  "expiryDate": "2025-12-31",
  "manufacturer": "PharmaCorp",
  "lowStockThreshold": 20
}
```

### Field Descriptions

| Field | Type | Description |
|-------|------|-------------|
| id | number | Unique medicine identifier (auto-generated) |
| name | string | Medicine name |
| category | string | Category (Pain Relief, Antibiotics, Vitamins, etc.) |
| price | number | Price per unit (USD) |
| stock | number | Current quantity in stock |
| expiryDate | string | Expiry date (YYYY-MM-DD format) |
| manufacturer | string | Manufacturing company name |
| lowStockThreshold | number | Alert threshold for low stock |

### Available Categories

- Pain Relief
- Antibiotics
- Vitamins
- Cold & Flu
- Digestive
- Allergy
- Blood Pressure
- Diabetes
- Heart Care
- Other

## 🎯 Features Overview

### State Management (Context API)
The MedicineContext provides:
- `medicines` - Array of all medicines
- `loading` - Loading state for API calls
- `error` - Error messages
- `notification` - Toast notifications
- Functions:
  - `fetchMedicines()` - Fetch all medicines from API
  - `addMedicine(data)` - Add new medicine
  - `updateMedicine(id, data)` - Update medicine
  - `deleteMedicine(id)` - Delete medicine
  - `updateStock(id, quantity)` - Reduce stock after sale
  - `getLowStockMedicines()` - Get medicines below threshold
  - `getExpiringMedicines()` - Get medicines expiring in 30 days
  - `getExpiredMedicines()` - Get expired medicines

### Form Validation
- Client-side validation without external libraries
- Validates on form submission
- Clears error when user starts typing
- Shows specific error messages

### Alerts & Notifications
- Low stock alerts (red background)
- Expiring soon alerts (yellow background)
- Expired medicine alerts (dark red background)
- Toast notifications for user actions (3 second duration)
- Real-time updates as inventory changes

### Responsive Design
- Mobile-first approach
- Breakpoints at 768px and 1024px
- Touch-friendly buttons and inputs
- Flexible grid layouts
- Optimized table display on mobile

## ❓ Troubleshooting

### Issue: "Cannot GET /medicines" error
**Solution**: Ensure JSON Server is running in Terminal 1
```bash
npm run server
```

### Issue: API not responding (Network error)
**Solution**: 
- Check if JSON Server is running
- Verify it's on port 5000
- Check firewall settings
- Try accessing `http://localhost:5000` in browser

### Issue: React app not loading
**Solution**:
- Clear browser cache (Ctrl+Shift+Delete)
- Check if React app is running in Terminal 2
- Look for errors in Terminal 2
- Run `npm install` again if needed

### Issue: Changes not appearing
**Solution**:
- Check browser console for errors (F12)
- Verify both servers are running
- Clear browser cache
- Restart both servers

### Issue: "EADDRINUSE: address already in use :::5000"
**Solution**: Port 5000 is already in use
```bash
# Windows: Kill process on port 5000
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux: Kill process on port 5000
lsof -ti :5000 | xargs kill -9
```

### Issue: Form validation not working
**Solution**:
- Check browser console for errors
- Ensure all required fields are filled
- Verify date format (YYYY-MM-DD)
- Check numeric fields have valid numbers

## 🚀 Deployment

### Prepare for Production

1. **Build React App**:
```bash
npm run build
```
Creates optimized build in `build/` folder

2. **Build Folder Structure**:
- React app → `build/` folder
- Can be deployed to Netlify, Vercel, GitHub Pages, AWS S3, etc.

### Deploy to Netlify

1. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

2. Build and deploy:
```bash
npm run build
netlify deploy --prod --dir=build
```

### Deploy to Vercel

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel --prod
```

### Important Notes

For production, you'll need:
- A real backend API (replace localhost:5000)
- Database (MongoDB, PostgreSQL, MySQL, etc.)
- Authentication system
- Hosting platform for API

Update `API_BASE_URL` in [src/services/api.js](src/services/api.js):
```javascript
const API_BASE_URL = 'https://your-api-domain.com';
```

## 📝 Sample Data

The database comes pre-populated with 10 sample medicines:
1. Paracetamol - Pain Relief
2. Ibuprofen - Pain Relief
3. Amoxicillin - Antibiotics
4. Vitamin C - Vitamins
5. Cough Syrup - Cold & Flu
6. Antacid - Digestive
7. Antihistamine - Allergy
8. Lisinopril - Blood Pressure
9. Metformin - Diabetes
10. Aspirin - Heart Care

### Reset Database

To reset to original data, delete or recreate db.json with initial data.

## 🎨 Customization

### Change Colors
Edit CSS modules in `src/styles/` folder:
- Primary color: `#667eea` (purple)
- Secondary color: `#764ba2` (dark purple)
- Success: `#4caf50` (green)
- Danger: `#f44336` (red)
- Warning: `#ffd93d` (yellow)

### Change API Port
Update in [src/services/api.js](src/services/api.js):
```javascript
const API_BASE_URL = 'http://localhost:YOUR_PORT';
```

And start JSON Server on custom port:
```bash
json-server --watch db.json --port YOUR_PORT
```

### Change Application Port
```bash
PORT=3001 npm start
```

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [React Router Documentation](https://reactrouter.com)
- [JSON Server Documentation](https://github.com/typicode/json-server)
- [MDN Web Docs](https://developer.mozilla.org)

## 📄 License

This project is open source and available for educational purposes.

## 🤝 Support

For issues or questions:
1. Check the Troubleshooting section
2. Review browser console (F12) for errors
3. Verify both servers are running
4. Check file structure matches the documentation

---

**Created**: March 2026
**Version**: 1.0.0
**Last Updated**: March 2026

💊 Happy Managing!
