# Notes App

A real-time notes app built with **Next.js** and **Firebase**, with a light glassmorphism UI. Built as a hands-on project to learn Firebase services end to end.

## Features

- Email/password and Google sign-in (Firebase Authentication)
- Create, edit and delete notes with live updates (Firestore `onSnapshot`)
- Image attachments (Firebase Storage)
- Per-user data protected by Security Rules (Firestore and Storage)
- Cloud Functions: a trigger that deletes a note's image when the note is deleted
- Landing page, protected `/notes` route, responsive layout

## Tech stack

Next.js (App Router) · TypeScript · Tailwind CSS · Firebase (Auth, Firestore, Storage, Cloud Functions) · lucide-react

## Run locally

Requirements: Node.js 24, Java (for the Firestore emulator), Firebase CLI.

```bash
npm install
cd functions && npm install && npm run build && cd ..
```

Create `.env.local` in the project root:

```
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
NEXT_PUBLIC_USE_EMULATOR=true
```

Start the emulators and the app in two terminals:

```bash
firebase emulators:start
npm run dev
```

Open http://localhost:3000. Emulator data is cleared on every restart, so sign up again.

## Project structure

```
app/            routes (landing, /login, /notes)
components/     UI components (NoteItem, AuthProvider, landing/)
lib/            Firebase setup and notes data layer
functions/      Cloud Functions (TypeScript)
firestore.rules / storage.rules   security rules
```

## Notes

Runs against the Firebase Emulator Suite. Deployment is not set up yet.

## 🎥 Demo

[Watch Demo]()


## 👥 Authors

- **Dania Salama** - [DaniaSalamadr4](https://github.com/DaniaSalamhdr4)