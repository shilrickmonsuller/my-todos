# My to-dos

A personal to-do list in a single HTML file. No build step and no dependencies to install.

## Features

- Tasks with a category, due date, note and star
- Subtasks with their own checkboxes and a progress count
- Links and references on each task, with optional names
- Groups for overdue, today, the next 7 days, later and no date
- Search, category filters, and undo for ticks and deletes
- Light and dark themes, and a layout that fits phones

## Run it

Open `index.html` in a browser.

To host it on GitHub Pages, go to **Settings > Pages**, choose **Deploy from a branch**, then select `main` and `/ (root)`. On a free GitHub plan the repository must be public for this.

## Where tasks are saved

- **Opened from this repository or GitHub Pages:** in that browser only, using `localStorage`. Tasks do not sync between devices, and clearing the site's data deletes them.
- **Opened as a Claude artifact:** in the artifact's own database.

The two lists are separate. No tasks are stored in this repository.
