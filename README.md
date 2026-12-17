# Happy Birthday Anandini — website starter

This is a free, static website made with HTML, CSS and JavaScript. No paid builder or backend is required.

## Preview on your computer

1. Download and unzip `anandini-birthday-website.zip`.
2. Open the unzipped folder.
3. Double-click `index.html` to open it in Chrome, Edge, Safari or Firefox.
4. Click the three-line menu to open the list of birthday letters.
5. Click a name to open that person's individual letter page.

If your browser restricts local media, run a local server instead:
- Install Visual Studio Code (free) and its "Live Server" extension.
- Open this folder in VS Code.
- Right-click `index.html` and choose **Open with Live Server**.

## Add more photos

1. Copy your photos into `assets/photos/`.
2. Use simple filenames, for example `photo-03.jpg`, `photo-04.webp`.
3. Open `script.js` in a text editor.
4. Find `const photos = [...]` near the top.
5. Add each filename as a new quoted path, separated by commas. Example:

```js
const photos = [
  "assets/photos/photo-01.webp",
  "assets/photos/photo-02.webp",
  "assets/photos/photo-03.jpg",
  "assets/photos/photo-04.webp"
];
```

The slideshow automatically advances every 2 seconds. You can use JPG, PNG or WebP images. Keep the filenames and letter case exactly the same.

## Add videos that play inside the page

1. Put MP4 videos in `assets/videos/`. MP4 (H.264 video + AAC audio) is the safest choice for broad browser support.
2. Open `script.js` and find `const videos = [...]`.
3. Add one object per video, like this:

```js
const videos = [
  { title: "Birthday wishes from friends", file: "assets/videos/friends.mp4" },
  { title: "A favourite memory", file: "assets/videos/memory.mp4" }
];
```

The website uses the browser's built-in HTML video player, so playback stays on the birthday website. The visitor presses Play; browsers generally block automatic video sound.

## Add each person's letter

1. Open `script.js`.
2. Find `const letters = { ... }`.
3. Replace the placeholder text for each person. Keep the name exactly as written.
4. Use `\n\n` between paragraphs. Example:

```js
"Yasha": "Dear Anandini,\n\nI hope your day is full of joy.\n\nWith love,\nYasha",
```

The names in the menu are already set up:
Yasha, Shefali, Vandana, Diya, Malavika, Jarna, Jiya, Meena mataji, Punya,
Krishna Priya, Jena, Sulakshana, Kashish, Lokapallika.

## Publish for free

A simple option is GitHub Pages:
1. Create a free account at https://github.com/.
2. Create a new **public** repository, for example `anandini-birthday`.
3. Upload the contents of this folder (not the ZIP file itself) to the repository's main branch.
4. Open the repository's **Settings → Pages**.
5. Under Build and deployment, select **Deploy from a branch**, choose `main` and `/ (root)`, then Save.
6. GitHub will show the published website URL in the Pages section.

You can also use Netlify's free plan by uploading the unzipped folder through its manual deploy flow. Free-plan terms can change, so check the provider's current limits before publishing.

## Important notes

- The two photos supplied with the request are included as the first two slideshow images.
- This is a starter project. Replace the placeholder letter text and add your remaining photos/videos before sharing.
- Anyone with the public website link can view it. Only upload photos, videos and letters that the people involved are comfortable sharing.
- Google Fonts are loaded online. If offline, the browser uses fallback fonts.
