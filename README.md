<p align="center"><a href="https://gdi.js.org"><img src="img/banner.svg" alt="Google Drive Index" width="100%"></a></p>

<p align="center"><a href="https://gdi.js.org"><b>Website and guide: gdi.js.org</b></a> · <a href="https://gdi-demo.tvui7ymx2crbhdgqa31ipvv14iwdx3t419yw3w8zjdxqcstlmxoqm3hfzv2brpu.workers.dev">Live demo</a> · <a href="https://gitlab.com/GoogleDriveIndex/Google-Drive-Index">Source code</a> · <a href="https://www.npmjs.com/package/@googledrive/index">npm</a></p>

> **The new system is here:** one button to install, a settings page at `/admin`, and no files to edit.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://gitlab.com/GoogleDriveIndex/Google-Drive-Index)

## ✨ Features

| | |
|---|---|
| 🗂️ **Every drive in one place** | My Drive, shared drives and folders, each with its own login rule if you want. |
| 🔎 **Fast search** | Search one drive or all of them, with breadcrumbs and bulk selection. |
| 🎬 **Play in the browser** | The built-in GDI Player for video and audio. Video.js, Plyr and DPlayer too. |
| 📄 **Preview anything** | PDF, images, code and Markdown open right on the page. |
| 🔐 **Your rules** | Username or Google sign-in, one session per user, IP and country blocks. |
| ⏳ **Links that expire** | Direct download links stop working after the number of days you choose. |
| ⚙️ **Settings page** | Everything is a switch at `/admin`. No files to edit. |
| 🔄 **Updates itself** | Once a day it installs a newer release and keeps your settings. |
| 📱 **Looks good on phones** | Light and dark themes, smooth motion, made for small screens. |

## 🧭 Setup, step by step

```mermaid
flowchart LR
  A[Cloudflare account] --> B[API token] --> C[Deploy] --> D[Google credentials] --> E["/admin"] --> F[Connect drives] --> G[Process]
```

### 1. Make a Cloudflare account

1. Open [dash.cloudflare.com/sign-up](https://dash.cloudflare.com/sign-up).
2. Sign up with your email and a strong password, then verify the email.
3. The free plan is enough to start.

### 2. Make a Cloudflare API token

1. Open [My Profile → API Tokens](https://dash.cloudflare.com/profile/api-tokens) and press **Create Token**.
2. Use the template **Edit Cloudflare Workers**.
3. Choose your own account, continue and create it.
4. Copy the token now. Cloudflare shows it only once.

> This token lets your site save settings and update itself. Never post it anywhere.

### 3. Press Deploy to Cloudflare

[🚀 Deploy to Cloudflare](https://deploy.workers.cloudflare.com/?url=https://gitlab.com/GoogleDriveIndex/Google-Drive-Index)

1. Cloudflare asks for a GitHub or GitLab account to keep your copy in.
2. Fill in three secrets:

| Secret | What to enter |
|---|---|
| `ADMIN_USERNAME` | A name for your first sign-in |
| `ADMIN_PASSWORD` | A password for your first sign-in |
| `CF_API_TOKEN` | The token from step 2 |

The database is created and connected for you.

### 4. Make your Google credentials

1. Open [Google Cloud Console](https://console.cloud.google.com/projectcreate) and create a project.
2. [Enable the Google Drive API](https://console.cloud.google.com/apis/library/drive.googleapis.com).
3. Set up the OAuth consent screen (app name and your email, audience **External**), then **Publish app**.
4. Under [Credentials](https://console.cloud.google.com/apis/credentials), create an **OAuth client ID** of type **Web application**.
5. Add this redirect URI, with your own site address: `https://YOUR-SITE/google/callback`
6. Copy the Client ID and Client Secret.

> If the consent screen stays in “Testing”, Google disconnects your site after 7 days.

<details><summary>Service account instead?</summary>

Create a service account, download its JSON key, and add its email address as a member of each shared drive. Paste the key in Settings under “Other ways”.

</details>

### 5. Sign in for the first time

1. Open `https://YOUR-SITE/admin`.
2. Sign in with the name and password from the deploy page.
3. Create your own admin account. The deploy-page login stops working after this.

Later you can move the panel to an address only you know, under **Security → Panel address**.

### 6. Connect Drive and pick your drives

1. Paste the Client ID and Secret, then press **Sign in with Google**.
2. If Google says the app is not verified, it is your own app: open **Advanced** and continue.
3. Press **Add my shared drives**, or **Add drive** for one drive or folder.
4. The ID is the last part of the address in Google Drive. Use `root` for My Drive.

### 7. Choose settings and press Process

1. Give your site a name and choose the player.
2. Keep **Require sign-in** on for private files.
3. Press **Process**. Your Worker writes the settings into itself and keeps secrets hidden.
4. Press **Open index**. Your site is live. 🎉

## ⚙️ What is in Settings

| Section | What you can do |
|---|---|
| **Drives to show** | Name, ID and kind of each drive. You can ask sign-in for the file links of one drive only. |
| **Site** | Name, video player, file sizes and times, download buttons, search across all drives, HEAD.md and README.md, storage bar, footer. |
| **Visitors** | Extra users as `name:password`, one per line. Or “Sign in with Google” for listed addresses (add `https://YOUR-SITE/google/callback` to your OAuth client). |
| **Security** | One sign-in per user, sign out on IP change, IP-locked links, link expiry, blocked countries and networks, folder passwords. |
| **Account** | Change your admin name or password, add two-factor sign-in or a passkey. |
| **Software update** | Automatic daily updates, or press **Update software** to check now. |

## 🆕 New in version 2.8.0

- **Your language:** English and 23 more, including ten Indian languages. Picked from the visitor’s browser, set for the site, or chosen by each visitor.
- **Install as an app:** Phones and computers can put your site on the home screen, with its name and logo.
- **Favourites and continue watching:** Star files and folders, and pick a video up where it stopped. Kept in the visitor’s browser.
- **Next episode:** When a video ends, the next one in the folder starts after a short countdown.
- **TVs and file apps:** Open your drives over WebDAV in VLC, Kodi and file apps, with a separate app password. Read only, off until you switch it on.
- **Organise on the site:** New folder, rename and move, for roles you allow. Off until you switch it on.
- **SEO:** Let search engines list the site (off by default), with your own tags, robots.txt and a sitemap.
- **Your logo:** Your own logo, and an optional watermark of it behind every page.
- **Folder-only access:** Give someone one folder, and nothing above or beside it can be reached.
- **Sign-out on password change:** Other browsers are signed out, and the admin password can be switched off once you have a passkey or Google sign-in.
- **Photo viewer:** Zoom by pinch, wheel or double tap; a tap leaves only the photo.

How each works: [the readme in the code repository](https://gitlab.com/GoogleDriveIndex/Google-Drive-Index/-/blob/master/README.md).

## 🔐 Security

Not end-to-end: whoever controls your Cloudflare account can read everything, and chat passes through Telegram.

| If this is taken | What follows |
|---|---|
| Your admin account | Member list and activity log read, members changed, site opened, **payment keys swapped so money goes to the intruder**, password changed. Saved keys stay hidden. Delete the secret `GDI_ADMIN`, then check every setting |
| Your Cloudflare account or token | Everything |
| The database alone | Names and messages unreadable; file names, roles, dates and amounts readable |
| The project's npm package | Sites with automatic updates install the bad release |

**Gaps:** the owner's Google sign-in does not ask for a second step; a WebDAV app password reads files without a second step; password hashing is lighter than recommended on the free plan; download links work for whoever holds them unless the role ties them to the browser.

## ✅ Do

- Keep sign-in switched on unless the files are meant to be public.
- Use a long password that you use nowhere else.
- Publish your Google consent screen.
- Share only files you have the right to share.
- Let the site update itself.

## ⛔ Don’t

- Don’t post your API token, client secret or refresh token anywhere.
- Don’t commit a configured `worker.js` to a public repository.
- Don’t rely on `.password` folders for real secrets: search and shared links still work.
- Don’t edit the code of a one-button install by hand: the next update replaces it.
- Don’t give other people your admin account.

## 🛠️ When something goes wrong

<details><summary>Google stops working after a week</summary>

The OAuth consent screen is still in “Testing”. Publish the app, then connect again.

</details>

<details><summary>redirect_uri_mismatch at Google sign-in</summary>

The redirect URI in your OAuth client must match your site address exactly, with `/google/callback`.

</details>

<details><summary>I forgot the admin password</summary>

Delete the `GDI_ADMIN` secret in the Cloudflare dashboard, then sign in with the deploy-page name and password.

</details>

<details><summary>Files are missing</summary>

Check the drive ID and that the account can open it. Google Forms and Sites are hidden.

</details>

<details><summary>“Invalid Request!” on a download</summary>

The link expired or changed, or your IP changed with IP lock on. Reload the list.

</details>

<details><summary>Search finds nothing in a folder</summary>

Google cannot search inside a plain folder. Use a shared drive or search all drives.

</details>

<details><summary>I need a new Cloudflare token</summary>

Edit the `CF_API_TOKEN` secret in the Cloudflare dashboard. The site never shows it.

</details>

## 👩‍💻 Developers

**You can**

- Fork it and change the look in `assets/gdi.css` and `motion.js`.
- Install by hand with your own `authConfig` and `uiConfig`.
- Use a D1 or KV user database.
- Find any file by its Drive ID: `/findpath?id=DRIVE_ID`.
- Call the listing and search API from your own tools.

**Keep in mind**

- A manual install does not update itself.
- Leave the settings line at the top of `worker.js` as it is.
- Leave the signing keys empty unless you know why; changing them breaks old links.
- Run `npm run lint` and `npm run build` before you send changes.

```sh
git clone https://gitlab.com/GoogleDriveIndex/Google-Drive-Index.git
cd Google-Drive-Index
npm install
npm run dev
```

**This repository** is the website: `index.html`, `site.css`, `site.js` and `img/`. There is no build step. Merging to the default branch publishes it.

## 💙 Sponsors

A big thank you to the companies that support this project.

<table align="center"><tr>
<td align="center" width="260"><a href="https://www.browserstack.com/"><h2>BrowserStack</h2></a>Testing on real browsers and devices</td>
<td align="center" width="260" bgcolor="#ffffff"><a href="https://1password.com/"><img src="img/1password.png" alt="1Password" width="200"></a><br>Passwords and secrets, kept safe</td>
<td align="center" width="260" bgcolor="#ffffff"><a href="https://tuta.com/"><img src="img/tuta-logo.png" alt="Tuta" width="180"></a><br>Private, encrypted email</td>
</tr></table>

## ⚠️ Disclaimer

gdi.js.org is an independent open-source project. It is not affiliated with or endorsed by Google or Cloudflare. Google Drive and other names are trademarks of their owners.

Each site is run by the person who installs it. That person is responsible for the files shared, for respecting copyright and for following the terms of Google and Cloudflare.

The software is provided “as is”, without warranty of any kind. Use it at your own risk and keep your own backups.

---

By [Parveen Bhadoo](https://x.com/ParveenBhadoo) · [Privacy Policy](https://gdi.js.org/privacy/) · [Terms of Use](https://gdi.js.org/terms/)
