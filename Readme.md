```markdown
# 🐑 Sheeps — YouTube Image Replacer Extension

Ever looked at YouTube and thought, *"This place needs more sheep"*?  
Well, this Chrome Extension fixes that. It replaces every YouTube image with adorable sheep pics from your local folder. 🐏💅  

---

## ✨ Features

- 🐑 Replaces **all images** on YouTube with random sheep pictures.
- ⚡ Works dynamically — even as you scroll or switch videos.
- 💾 Uses **local images**, no external links required.
- 🧠 Built with **Manifest v3** (latest Chrome extension format).

---

## 📂 Project Structure

```

Sheeps/
├── manifest.json
├── Content.js
└── images/
├── sheep1.jpg
├── sheep2.jpg
├── sheep3.jpg
├── sheep4.jpg
├── sheep5.jpg
├── sheep6.jpg
├── sheep7.jpg
├── sheep8.jpg
└── sheep9.jpg

````

---

## ⚙️ Installation

1. Clone this repo or download it as a ZIP:
   ```bash
   git clone https://github.com/YOUR_USERNAME/sheeps-extension.git
````

2. Open **Google Chrome** and go to:

   ```
   chrome://extensions/
   ```

3. Enable **Developer Mode** (toggle in the top right corner).

4. Click **Load unpacked** and select the folder containing this project.

5. Go to [YouTube](https://www.youtube.com) and enjoy your fluffy takeover. 🐏💥

---

## 🧠 How It Works

* `Content.js` finds every `<img>` tag on YouTube.
* Each image’s `src` is swapped with a random sheep image.
* A `MutationObserver` keeps watching the page, so even new thumbnails load with sheep.

## ⚠️ Note

Make sure your image filenames match exactly what’s in `Content.js`, and that they’re included in the `images/` folder.
If you want to only replace **thumbnails** (not logos or profile pics), you can tweak the selector in the script.
