# AYA'S BIRTHDAY SURPRISE 💗🎀

An interactive birthday surprise for Aya, from her best friend.
Built with plain HTML, CSS and JavaScript. No build step, no installs.

## The experience

1. **Secret envelope** – a glowing envelope with a heart wax seal opens and the letter slides out.
2. **The letter** – the full birthday message on paper, revealed line by line.
3. **Birthday cake** – "Make a wish" blows the candles out and sets off fireworks.
4. **Photo memories** – four glowing frames (tap a photo to see it bigger).
5. **Final surprise** – a spinning galaxy of stars gathers into the name **AYA**, then the last message and fireworks.

A small music player floats at the bottom of the screen (play/pause, volume, mute).

## Run it in Visual Studio Code

1. Open the `aya-birthday` folder in VS Code (`File > Open Folder`).
2. Install the **Live Server** extension if you don't have it.
3. Right-click `index.html` and choose **Open with Live Server**.

You can also just double-click `index.html`. An internet connection is needed once for the fonts.

## Add your photos

Put four photos in `assets/images/` with exactly these names:

```
assets/images/photo1.jpg
assets/images/photo2.jpg
assets/images/photo3.jpg
assets/images/photo4.jpg
```

Portrait photos look best. If a photo is missing, a soft placeholder frame is shown instead.
To change the small captions, edit the `<figcaption>` lines in `index.html` (Screen 4).

## Change the music

Replace `assets/music/birthday.mp3` with your own song and keep the same file name.
The included track is a simple music-box version of "Happy Birthday to You"
(a public-domain melody) generated for this project, so it is free to use.
Music only starts after the first tap, as browsers require.

## Change the text

- The letter is in `index.html`, Screen 2 (`.paper-body`).
- The final message is in `index.html`, Screen 5 (`.final-msg`).
- The name drawn by the stars is the text `'AYA'` in `script.js` (section 9).

## Change the colours

All colours are at the top of `style.css` under `:root`.

## Share it with Aya

Upload the whole folder to any free static host (GitHub Pages, Netlify Drop, Vercel) and send her the link.

## Files

```
aya-birthday/
├── index.html
├── style.css
├── script.js
├── assets/
│   ├── images/   (your photos go here)
│   └── music/    (birthday.mp3)
└── README.md
```
