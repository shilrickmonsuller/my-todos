# Set up Google accounts and syncing

This is a one-time setup of about 15 minutes. It's free and needs no card. Until you finish it, the app works without accounts and keeps tasks on each device.

Use a **new** Firebase project, separate from A Day With Jesus, so the two apps' users and security rules never mix.

## 1. Put the app online

1. Open https://github.com/new and create a **public** repository named `my-todos`. Leave the README, .gitignore and license options off.
2. On the new repository's page, click **uploading an existing file**. Drag in everything from this folder, including the `icons` and `vendor` folders, then click **Commit changes**.
3. Go to **Settings > Pages**. Choose **Deploy from a branch**, then **main** and **/ (root)**, then **Save**.
4. After a minute or two the app opens at `https://shilrickmonsuller.github.io/my-todos/`.

## 2. Create the Firebase project

1. Open https://console.firebase.google.com and click **Create a project**.
2. Name it `My To-dos`. Turn Google Analytics off. Stay on the free **Spark** plan.

## 3. Turn on Google sign-in

1. Open **Authentication** and click **Get started**.
2. Under **Sign-in method**, choose **Google** and switch it on. Set the public name to `My to-dos`, choose your support email, then **Save**.
3. Open **Settings > Authorized domains > Add domain** and add `shilrickmonsuller.github.io`.

## 4. Create the database

1. Open **Firestore Database** and click **Create database**.
2. Choose a location near you, such as `asia-southeast1` (Singapore). You can't change it later.
3. Start in **production mode**.
4. Open the **Rules** tab, delete what's there, paste everything from `firestore.rules`, and click **Publish**.

Don't skip the rules. They are what stops one person from reading another person's tasks.

## 5. Connect the app

1. Click the gear, then **Project settings**. Under **Your apps**, click the web icon `</>`.
2. Name it `My to-dos web` and click **Register app**. Leave Firebase Hosting off.
3. In GitHub, open `config.js` and click the pencil. Copy **apiKey**, **authDomain**, **projectId** and **appId** from Firebase between the quotes, then **Commit changes**.

These four values are meant to be public. The security rules protect the data.

## 6. Try it

1. Wait a minute, then open the app and click **Continue with Google**.
2. Add a task. Open your account at the top: it should say "All changes are saved to your account."
3. Sign in with the same Google account on your phone. The task should be there.
4. Sign in with a different Google account. That list should be empty.

## If something goes wrong

| What you see | What to do |
|---|---|
| Google sign-in is not set up yet | `config.js` still says PASTE, or GitHub Pages hasn't updated. Wait a minute and reload. |
| This web address is not allowed to sign in yet | Do step 3.3 again. |
| Google sign-in is not turned on in Firebase yet | Do step 3.2 again. |
| Your tasks could not be opened | The rules aren't published. Do step 4.4 again. |
| Your browser blocked the Google window | Allow pop-ups for the site. If you opened the link inside Messenger or Facebook, open it in Chrome or Safari. |

## Good to know

- **Free limits:** the Spark plan allows 50,000 reads and 20,000 writes a day, which is plenty for you and a group of friends. Check Firebase's pricing page for current limits.
- **As the owner,** you can see the database in the Firebase console, including other people's tasks. `privacy.html` tells users this.
- **Updating the app:** upload the changed files over the old ones, and raise the number in the first lines of `sw.js`. Don't overwrite your filled-in `config.js`.
