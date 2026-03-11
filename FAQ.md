# 🤔 FAQ - Frequently Asked Questions

## Installation & Setup

### Q: Do I need Node.js installed?
**A:** Yes, Node.js v14 or higher is required. Download from [nodejs.org](https://nodejs.org)

```bash
node --version  # Check if installed
npm --version
```

### Q: What if `npm install` fails?
**A:** Try these steps:
1. Delete `node_modules` folder and `package-lock.json`
2. Clear npm cache: `npm cache clean --force`
3. Run `npm install` again

### Q: Why do I need two terminals?
**A:** One runs the React app (Frontend) on port 3000, the other runs JSON Server (Backend) on port 5000. They communicate with each other.

### Q: Can I use only one terminal?
**A:** No, both must run simultaneously. If you close one, the app won't work properly.

---

## Running the Application

### Q: The app is running but API requests fail?
**A:** Make sure both servers are running:
1. Terminal 1: `npm run server` (should show "JSON Server is running")
2. Terminal 2: `npm start` (should open browser at localhost:3000)

### Q: Port 5000 is already in use. What do I do?
**A:** Either use a different port or kill the process:

**Windows:**
```bash
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

**macOS/Linux:**
```bash
lsof -ti :5000 | xargs kill -9
```

### Q: The browser doesn't auto-open. Is that normal?
**A:** Yes. Just manually open [http://localhost:3000](http://localhost:3000)

### Q: App loads but shows "loading medicines..."?
**A:** Check:
1. Is JSON Server running? (Check Terminal 1)
2. Is it on port 5000?
3. Open browser console (F12) for errors

---

## Features & Functionality

### Q: How do I add a new medicine?
**A:** 
1. Go to "Inventory" page
2. Click "+ Add New Medicine"
3. Fill in all required fields (marked with *)
4. Click "Add Medicine"

### Q: What happens if expiry date is in the past?
**A:** You'll see an error message. Expiry dates must be in the future.

### Q: Can I edit medicines?
**A:** Yes! Click the edit button (✏️) in the inventory table.

### Q: How do I delete a medicine?
**A:** Click the delete button (🗑️) and confirm the action.

### Q: What's the low stock threshold?
**A:** The quantity at which medicine is flagged as "low stock" with a red badge.

### Q: How are expiring medicines calculated?
**A:** Medicines expiring within 30 days from today show yellow alert.

### Q: Can I undo a delete?
**A:** No. Confirm carefully! There's a confirmation dialog to prevent accidents.

---

## Billing & Sales

### Q: How do I create a bill?
**A:**
1. Go to "Billing & Sales"
2. Enter customer name (required)
3. Select medicine and quantity
4. Click "Add to Cart"
5. Review items and total
6. Click "Generate Bill & Print"

### Q: What if I don't have enough stock?
**A:** You'll see an error: "Only X units available in stock"

### Q: Does the bill update stock automatically?
**A:** Yes! When you generate a bill, stock for those medicines decreases.

### Q: Can I edit quantity after adding to cart?
**A:** Yes! Change the quantity in the cart table.

### Q: Is there a tax applied?
**A:** Yes, 5% tax is automatically calculated.

### Q: Can I print the bill?
**A:** Yes! A print dialog opens automatically. Use Ctrl+P to print.

---

## Search & Filter

### Q: How do I search for a medicine?
**A:** Use the search box and type medicine name or manufacturer. Results update instantly.

### Q: Can I filter by category?
**A:** Yes! Use the category dropdown to filter medicines.

### Q: Can I combine search and filter?
**A:** Yes! Both work together.

---

## Import/Export

### Q: How do I export inventory as CSV?
**A:** Go to Inventory page and click "📥 Export as CSV"

### Q: What software opens CSV files?
**A:** 
- Excel
- Google Sheets
- LibreOffice Calc
- Any text editor

### Q: Can I import CSV files?
**A:** Not in this version. You can manually add medicines through the form.

---

## Database & Data

### Q: Where is the database stored?
**A:** In `db.json` file in the project root.

### Q: Can I edit db.json directly?
**A:** Yes, but restart JSON Server for changes to take effect.

### Q: How do I reset the database?
**A:** Delete `db.json` content and restart JSON Server (it will recreate with default data).

### Q: Can I backup my data?
**A:** Copy the `db.json` file to another location.

### Q: How many medicines can I store?
**A:** As many as you want! JSON Server can handle large datasets.

---

## Errors & Troubleshooting

### Q: "Cannot GET /medicines" error?
**A:** JSON Server isn't running. Start it:
```bash
npm run server
```

### Q: "Failed to fetch" error?
**A:** 
1. Check JSON Server is running
2. Check browser console (F12)
3. Verify port 5000 is not blocked

### Q: Form validation not working?
**A:** Check browser console for errors. Ensure all required fields are filled.

### Q: Page shows blank/loading indefinitely?
**A:**
1. Hard refresh: Ctrl+F5
2. Clear cache: Ctrl+Shift+Delete
3. Restart both servers

### Q: API returns 404 error?
**A:** Medicine might have been deleted. Refresh the page.

### Q: "Port already in use" error?
**A:** Kill the process on that port (see FAQ above).

---

## Performance

### Q: The app feels slow?
**A:**
1. Clear browser cache
2. Check network tab (F12) for slow requests
3. Restart both servers

### Q: Will this work with thousands of medicines?
**A:** JSON Server is suitable for development/demo. For production, use real database (MongoDB, PostgreSQL, etc.)

### Q: Should I optimize before deploying?
**A:** Yes, run `npm run build` to create optimized version.

---

## Customization

### Q: Can I change the colors?
**A:** Yes! Edit CSS files in `src/styles/` folder. Update color variables:
- Primary: `#667eea`
- Danger: `#f44336`
- Success: `#4caf50`

### Q: Can I add more medicines to sample data?
**A:** Edit `db.json` and add entries to the medicines array.

### Q: Can I change the API port?
**A:** Yes:
1. Start JSON Server: `json-server --watch db.json --port 5001`
2. Update `src/services/api.js`:
   ```javascript
   const API_BASE_URL = 'http://localhost:5001';
   ```

### Q: Can I change the app title?
**A:** Edit `public/index.html` and change the `<title>` tag.

### Q: Can I add more pages?
**A:** Yes! Create new files in `src/pages/` and add routes in `App.jsx`.

---

## Deployment

### Q: Can I deploy this to production?
**A:** Yes, but you need a real backend API. Build with:
```bash
npm run build
```

### Q: What platforms support React apps?
**A:**
- Netlify
- Vercel
- GitHub Pages
- AWS Amplify
- Heroku
- Any Node.js hosting

### Q: Do I need to deploy JSON Server?
**A:** For production, replace it with a real database API (Firebase, MongoDB Atlas, custom backend).

### Q: How do I deploy to Netlify?
**A:**
1. Build: `npm run build`
2. Install: `npm install -g netlify-cli`
3. Deploy: `netlify deploy --prod --dir=build`

---

## Browser Compatibility

### Q: Which browsers are supported?
**A:** All modern browsers (Chrome, Firefox, Safari, Edge)

### Q: Does it work on mobile?
**A:** Yes! The app is fully responsive.

### Q: Can I use Internet Explorer?
**A:** No, this uses modern JavaScript that IE doesn't support.

---

## File Management

### Q: Can I rename files?
**A:** Yes, but update imports in other files accordingly.

### Q: What's the .gitignore file?
**A:** It tells Git which files to ignore (node_modules, build, etc.)

### Q: Can I delete node_modules?
**A:** Yes, you can regenerate it with `npm install`

---

## Support & Resources

### Q: Where do I find documentation?
**A:**
- [README.md](README.md) - Complete documentation
- [QUICKSTART.md](QUICKSTART.md) - Quick start guide
- [COMMANDS.md](COMMANDS.md) - Command reference
- [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) - Project overview

### Q: What if my question isn't answered here?
**A:**
1. Check README.md (more detailed)
2. Look at console errors (F12)
3. Check browser network requests
4. Review code comments

### Q: Can I contribute to this project?
**A:** Yes! It's a complete, open-source project ready for enhancement.

---

## Learning

### Q: Is this good for learning React?
**A:** Absolutely! It demonstrates:
- Functional components & hooks
- Context API
- React Router
- Fetch API
- Form handling
- Component composition

### Q: Can I modify the code to learn?
**A:** Yes! That's the best way to learn. Experiment and see what breaks!

### Q: What should I learn next?
**A:**
- Redux (for larger state management)
- Testing with Jest/React Testing Library
- TypeScript for type safety
- Authentication systems
- Real databases

---

## Conclusion

**Can't find your answer?**
1. Check browser console (F12) for error messages
2. Verify both servers are running
3. Try restarting both servers
4. Review the README.md file
5. Check the code comments

**Still stuck?**
- Review the error message carefully
- Google the error message
- Check the COMMANDS.md for troubleshooting

Good luck! 💊
