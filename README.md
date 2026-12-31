# My to-dos

A to-do list that syncs across devices with a Google account. It works offline and installs on phones and computers. Plain HTML and JavaScript, with no build step.

## Features

- Google account sign-in with live syncing (Firebase Authentication and Cloud Firestore)
- Works without an account too, and can move those tasks into an account later
- Home with a week strip, daily progress ring and ongoing tasks
- Projects with progress, a profile page, task lists, a month calendar and an activity overview
- Routines, start and end times, and people labels
- Due dates and times, repeats, priorities, projects, subtasks, notes and links
- Search, filters, sorting, undo, trash, backup and restore
- Offline use, installable app, keyboard shortcuts
- Sign out, and delete account with all its data

## Set it up

Follow [SETUP.md](SETUP.md).

## Files

| File | What it does |
|---|---|
| `index.html` | The whole app |
| `config.js` | Your Firebase settings |
| `firestore.rules` | Security rules that keep each person's tasks private to them |
| `sw.js`, `manifest.webmanifest`, `icons/` | Offline use and installing |
| `vendor/` | Firebase 10.14.1 libraries |
| `privacy.html` | Privacy page |
