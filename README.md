# Gurtej S. Basant Portfolio

A modern, responsive portfolio website built with React and Framer Motion, recreating the exact design from the Framer prototype.

## Features

- **Smooth Animations**: Built with Framer Motion for fluid page transitions and micro-interactions
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Modern UI**: Dark theme with green accent colors (#00ff88)
- **Interactive Elements**: Hover effects, animated status indicators, and smooth scrolling
- **Professional Layout**: Clean typography using Inter font family

## Technologies Used

- React 18
- Framer Motion (animations)
- CSS3 (Flexbox, Grid, Custom Properties)
- Inter Font Family

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Project Structure

```
src/
├── components/
│   ├── Header.js          # Top navigation with status and buttons
│   ├── Header.css
│   ├── HeroSection.js     # Main content area with name and image
│   ├── HeroSection.css
│   ├── Navigation.js      # Side navigation menu
│   └── Navigation.css
├── App.js                 # Main app component
├── App.css               # Global styles
├── index.js              # React entry point
└── index.css             # Base styles
```

## Customization

- Update profile image in `HeroSection.js`
- Modify colors in CSS files (search for `#00ff88` for accent color)
- Add more sections by creating new components
- Customize animations in Framer Motion components

## Build for Production

```bash
npm run build
```

This builds the app for production to the `build` folder.
