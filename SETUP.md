# Setup Instructions

## Quick Start (No Node.js Required)

Since Node.js is not installed on your system, I've created a standalone HTML version that you can run immediately:

1. **Open the website**: Double-click on `index-standalone.html` to open it in your web browser
2. **That's it!** The website will load with all features working

## Full Development Setup (Requires Node.js)

To run the full React version with all animations and features, you'll need to install Node.js first:

### Step 1: Install Node.js
1. Go to [nodejs.org](https://nodejs.org/)
2. Download and install the LTS version
3. Restart your command prompt/PowerShell

### Step 2: Install Dependencies
```bash
cd C:\healthy-lifestyle
npm install
```

### Step 3: Start Development Server
```bash
npm run dev
```

### Step 4: Open in Browser
Visit `http://localhost:5173` in your browser

## Features Comparison

### Standalone Version (`index-standalone.html`)
- ✅ All sections and content
- ✅ Responsive design
- ✅ Basic animations
- ✅ Interactive elements
- ✅ Works without any installation
- ❌ No Framer Motion animations
- ❌ No React components

### Full React Version
- ✅ All features from standalone version
- ✅ Advanced Framer Motion animations
- ✅ React component architecture
- ✅ Hot reload during development
- ✅ Optimized build process
- ❌ Requires Node.js installation

## File Structure

```
healthy-lifestyle/
├── index-standalone.html    # Standalone version (works immediately)
├── src/                     # React source code
│   ├── components/          # React components
│   ├── App.jsx             # Main app component
│   ├── main.jsx            # Entry point
│   └── index.css           # Styles
├── package.json            # Dependencies
├── tailwind.config.js      # Tailwind configuration
├── vite.config.js          # Vite configuration
└── README.md               # Documentation
```

## Troubleshooting

### If the standalone version doesn't work:
- Make sure you're opening `index-standalone.html` in a modern browser (Chrome, Firefox, Safari, Edge)
- Check that you have an internet connection (for fonts and images)

### If you want to install Node.js:
1. Download from [nodejs.org](https://nodejs.org/)
2. Run the installer as administrator
3. Restart your computer
4. Open a new command prompt/PowerShell
5. Run `node --version` to verify installation
6. Follow the full development setup steps above

## Next Steps

1. **Try the standalone version first** - it has all the content and basic functionality
2. **Install Node.js** if you want the full development experience
3. **Customize the content** by editing the HTML or React components
4. **Deploy to a web server** when ready to go live

The website is fully functional and ready to use!
