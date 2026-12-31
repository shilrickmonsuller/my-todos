# File uploads and the Claude connection

Do Part 1 to upload files from the app. Do Part 2 to let Claude add and update tasks for you. Both are free.

## Part 1: Turn on file uploads (about 3 minutes)

Files are saved in your own Google Drive, in a folder called **My to-dos**.

1. Open https://console.cloud.google.com/apis/library/drive.googleapis.com?project=my-to-dos-8f626 with the Google account that owns the Firebase project.
2. Check that **My To-dos** is the project shown at the top, then click **Enable**.
3. In the app, open a task, tap **Connect Google Drive to upload**, choose your account and allow access. If Google shows a permission box for Drive, tick it.
4. Tap **Upload files** and choose your files, then tap **Save**.

Google asks you to connect again after about an hour. This is normal.

## Part 2: Connect Claude (about 10 minutes)

A small program in your own Cloudflare account passes Claude's requests to your to-do list. It works as you, under the same security rules as the app, so it can reach only your own tasks. It cannot delete tasks.

### 1. Create the worker

1. Sign in at https://dash.cloudflare.com and open **Workers & Pages** (it may be under **Compute**).
2. Create a new Worker from the **Hello World** starter. Name it `my-todos-claude` and click **Deploy**.
3. Click **Edit code**. Delete everything in the editor, paste all of [claude-connector/worker.js](claude-connector/worker.js), and click **Deploy**.

### 2. Add the two secrets

1. In the to-do app, open **Profile > Connect to Claude**.
2. In Cloudflare, open the worker's **Settings > Variables and Secrets** and click **Add**.
3. Choose type **Secret**, name it `TODO_TOKEN`, and paste the value copied from the app.
4. Add a second **Secret** named `TODO_KEY` with the other value.
5. Click **Deploy**.

### 3. Add it to Claude

1. In Cloudflare, copy the worker's address. It looks like `https://my-todos-claude.yourname.workers.dev`.
2. In the app's **Connect to Claude** screen, paste it under **Your worker address** and tap **Copy the connector address for Claude**.
3. In Claude, go to where you manage connectors, choose **Add custom connector**, name it `My to-dos`, and paste the address. Leave the sign-in (OAuth) fields empty.
4. To let Claude attach files, also connect **Google Drive** in Claude.

### 4. Try it

Start a new chat and say:

- "What's on my to-do list this week?"
- "Add a task to send the proposal on Friday at 2 PM, high priority, in Client outreach."
- "Save this file to my Drive and attach it to the proposal task."

## Keep it safe

- `TODO_TOKEN`, `TODO_KEY` and the full connector address work like passwords. Paste them only into Cloudflare and Claude's connector settings. Never put them in a chat, a screenshot or this repository.
- To disconnect, delete the worker in Cloudflare and remove the connector in Claude.
- If a secret leaks, delete the worker right away. That stops the connector address, but a leaked `TODO_TOKEN` can still be used on its own. To end it, go to Firebase **Authentication > Users**, disable your user, wait an hour, then enable it and sign in again.

## If something goes wrong

| What you see | What to do |
|---|---|
| Google Drive is not turned on for this app yet | Do Part 1, step 2. Wait a few minutes, then try again. |
| Google says the app is not verified or access is blocked | In Google Cloud, open **Google Auth Platform > Audience** and check that the app is **In production**. |
| Opening the worker address shows "Add the TODO_TOKEN and TODO_KEY secrets first" | Do Part 2, section 2 again. |
| Opening the worker address shows "Not found" | That is correct. Only Claude's full address works. |
| Claude can't connect | Copy the connector address from the app again. The key in it must match `TODO_KEY` in Cloudflare. |
| Claude says the connection has expired | Copy a new `TODO_TOKEN` from the app into Cloudflare. |
| Claude says the security rules refused | Publish the latest `firestore.rules` in Firebase. |
