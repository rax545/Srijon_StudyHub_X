# Srijon StudyHub X — Fixed Professional GOAT Version

## Features
- Professional StudyHub UI
- Created by Srijon branding everywhere
- Login/profile system using localStorage
- Dashboard + progress save
- Language selector
- OG theme selector
- Visual beginner lessons
- Real compiler using Piston API
- HTML live preview
- Quiz/exam + leaderboard
- Certificate generator with Srijon branding
- AI study assistant mock
- Live code sharing
- Smooth animation and dragon cursor

## Folder Structure
```
index.html
assets/
  styles.css
  app.js
README.md
```

## Deploy
Upload this full folder to Netlify, Vercel, GitHub Pages, or Render static hosting.

For Render web service, make sure your server serves this folder.


## Firebase Merge Upgrade

This ZIP keeps the old professional StudyHub design and adds:
- Firebase Google login
- Real progress save
- Verified certificate ID
- Certificate verification inside the same website

### Setup
1. Open Firebase Console
2. Create project
3. Add Web App
4. Copy Firebase config
5. Paste into `assets/firebase-config.js`
6. Enable Authentication > Google
7. Enable Firestore Database
8. Deploy the full folder to Netlify

If Firebase config is not added, the old website still works normally.
