# 🔧 Command Cheat Sheet

## Starting the Application

### First Time Setup
```bash
cd path\to\alice
npm install
```

### Running the Application
**Terminal 1 - Start JSON Server:**
```bash
npm run server
```

**Terminal 2 - Start React App:**
```bash
npm start
```

## Development Commands

### Build for Production
```bash
npm run build
```
Creates optimized build in `build/` folder

### Run Tests
```bash
npm test
```

### Eject Configuration (⚠️ Irreversible)
```bash
npm run eject
```

## Troubleshooting Commands

### Clear npm Cache
```bash
npm cache clean --force
```

### Reinstall Dependencies
```bash
rm -r node_modules package-lock.json
npm install
```

### Kill Process on Port 5000 (JSON Server)
**Windows:**
```bash
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

**macOS/Linux:**
```bash
lsof -ti :5000 | xargs kill -9
```

### Kill Process on Port 3000 (React App)
**Windows:**
```bash
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

**macOS/Linux:**
```bash
lsof -ti :3000 | xargs kill -9
```

## Custom Configuration

### Change React App Port
```bash
PORT=3001 npm start
```

### Change JSON Server Port
```bash
json-server --watch db.json --port 5001
```

Then update API_BASE_URL in `src/services/api.js`

## Useful Browser Developer Tools

### Open Developer Tools
```
F12 or Ctrl+Shift+I (Windows/Linux)
Cmd+Option+I (macOS)
```

### Check Console for Errors
F12 → Console Tab

### View Network Requests
F12 → Network Tab

### Check Application Storage
F12 → Application Tab

### Toggle Mobile View
Ctrl+Shift+M (Windows/Linux)
Cmd+Shift+M (macOS)

## File Management Commands

### Navigate to Project
```bash
cd path\to\alice
```

### List Files
```bash
# Windows
dir

# macOS/Linux
ls -la
```

### Create New File
```bash
# Windows
echo > filename.txt

# macOS/Linux
touch filename.txt
```

### Remove Directory
```bash
# Windows
rmdir /s foldername

# macOS/Linux
rm -rf foldername
```

## Git Commands (if using version control)

### Initialize Repository
```bash
git init
```

### Add Files
```bash
git add .
```

### Commit Changes
```bash
git commit -m "Your message"
```

### View Status
```bash
git status
```

## JSON Server API Testing

### Test with curl (macOS/Linux)
```bash
# Get all medicines
curl http://localhost:5000/medicines

# Get single medicine
curl http://localhost:5000/medicines/1

# Add medicine
curl -X POST http://localhost:5000/medicines \
  -H "Content-Type: application/json" \
  -d '{"name":"New Med","category":"Pain Relief","price":10,"stock":50,"expiryDate":"2025-12-31","manufacturer":"Test","lowStockThreshold":20}'
```

### Test with Postman
1. Download Postman from postman.com
2. Create new request
3. Select GET/POST/PUT/DELETE
4. Enter URL: http://localhost:5000/medicines
5. Send request

## npm Shortcuts

### List Installed Packages
```bash
npm list
```

### Install Specific Package
```bash
npm install package-name
```

### Uninstall Package
```bash
npm uninstall package-name
```

### Install as Dev Dependency
```bash
npm install --save-dev package-name
```

### Update All Packages
```bash
npm update
```

### Check for Vulnerabilities
```bash
npm audit
```

### Fix Vulnerabilities Automatically
```bash
npm audit fix
```

## Environment Variables

### Create .env file
```bash
# In project root directory
echo REACT_APP_API_URL=http://localhost:5000 > .env
```

### Use in Code
```javascript
const API_URL = process.env.REACT_APP_API_URL;
```

## Common Issues & Quick Fixes

### Port Already in Use
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti :5000 | xargs kill -9
```

### Clear Browser Cache
```
Ctrl+Shift+Delete (Windows/Linux)
Cmd+Shift+Delete (macOS)
```

### Hard Refresh Browser
```
Ctrl+F5 (Windows/Linux)
Cmd+Shift+R (macOS)
```

### Clear npm Cache
```bash
npm cache clean --force
```

### Node Version Check
```bash
node --version
npm --version
```

## Quick Reference URLs

| Component | URL |
|-----------|-----|
| React App | http://localhost:3000 |
| JSON Server | http://localhost:5000 |
| API Endpoint | http://localhost:5000/medicines |
| Dashboard | http://localhost:3000/ |
| Inventory | http://localhost:3000/inventory |
| Billing | http://localhost:3000/sales |

## Performance Optimization

### Check Bundle Size
```bash
npm run build
npm install -g serve
serve -s build
```

### Analyze Bundle
```bash
npm install --save-dev source-map-explorer
npm run build
npx source-map-explorer 'build/static/js/*.js'
```

## Deployment Commands

### Build and Deploy to Netlify
```bash
npm run build
npm install -g netlify-cli
netlify deploy --prod --dir=build
```

### Build and Deploy to Vercel
```bash
npm install -g vercel
vercel --prod
```

## Useful Keyboard Shortcuts

### Terminal/Command Prompt
- **Ctrl+C** - Stop current process
- **Ctrl+L** - Clear screen
- **Arrow Keys** - Navigate command history
- **Tab** - Auto-complete

### Code Editor (VS Code)
- **Ctrl+K, Ctrl+F** - Format code
- **Ctrl+H** - Find and replace
- **Ctrl+`** - Toggle terminal
- **Ctrl+J** - Toggle panel

### Browser
- **F12** - Developer tools
- **Ctrl+Shift+C** - Inspect element
- **Ctrl+Shift+M** - Toggle mobile view
- **Ctrl+Shift+Delete** - Clear cache

---

💡 **Tip**: Pin this file for quick reference while developing!

Save as bookmark or print for quick access during development.
