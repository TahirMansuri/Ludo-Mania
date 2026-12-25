<p align="center"><img src="docs/banner.jpg" alt="Ludo Mania: neighbours playing ludo on a cot in a village courtyard" width="100%"></p>

<h1 align="center">🎲 Ludo Mania</h1>

<p align="center"><b>Village ludo in 3D.</b> Pull up a stool, roll the dice in a brass plate, and mind Ganpat Kaka's jokes.</p>

<p align="center">
<img src="https://img.shields.io/badge/3D-Three.js-c8321f?style=for-the-badge&logo=threedotjs&logoColor=white" alt="3D with Three.js">
<img src="https://img.shields.io/badge/JavaScript-no%20build%20step-f0ad12?style=for-the-badge&logo=javascript&logoColor=white" alt="JavaScript, no build step">
<img src="https://img.shields.io/badge/Players-2%20to%204-2a8f43?style=for-the-badge" alt="2 to 4 players">
<img src="https://img.shields.io/badge/Languages-English%20%7C%20मराठी%20%7C%20हिंदी-2461c0?style=for-the-badge" alt="English, Marathi, Hindi">
</p>

<p align="center"><a href="#-screenshots">Screenshots</a> · <a href="#-features">Features</a> · <a href="#-how-to-play">How to play</a> · <a href="#-run-it">Run it</a> · <a href="#-inside-the-code">Code</a> · <a href="#-developer">Developer</a></p>

---

## 📸 Screenshots

| 🏡 Menu | 🎯 Your move | 💬 The neighbours talk back |
|:---:|:---:|:---:|
| <img src="docs/menu.jpg" alt="Menu with player count and colour choice" width="260"> | <img src="docs/play.jpg" alt="Board with two red tokens ready to move" width="260"> | <img src="docs/lines.jpg" alt="A funny line in Hindi after a token is cut" width="260"> |

## ✨ Features

- 🏡 **A real courtyard:** a woven cot, a neem tree, rangoli at the door and hens pecking about
- 🎲 **Dice in a brass plate:** it tumbles, bounces and settles in 3D
- 🤖 **Play the computer,** or 👨‍👩‍👧‍👦 **2 to 4 friends** on one phone with their own names
- 😂 **Funny lines** when someone rolls a six, gets cut or wins
- 🙌 **Players who react:** arms up for a win, head in hands for a cut token
- 🎨 **Pick your colour:** red, green, yellow or blue
- 💾 **Continue later:** an unfinished game stays on the device, no account needed
- ⏩ **2× speed** when you are in a hurry
- 📱 Works on phones and laptops, upright or sideways

## 📜 How to play

| | Rule |
|:---:|---|
| 6️⃣ | A six brings a token out |
| 🔁 | Roll again after a six, a cut, or getting a token home |
| 🚫 | Three sixes in a row and the turn is lost |
| ⭐ | Tokens on a star are safe, and so are two of the same colour together |
| 🏠 | You need the exact number to reach home |
| 🍀 | All tokens stuck inside? A six comes 3 times in 10, and within 8 rolls at most |

The dice follows the same rules for you and the computer.

**⌨️ Keyboard:** <kbd>Space</kbd> rolls, <kbd>1</kbd> to <kbd>4</kbd> pick a token, <kbd>Esc</kbd> pauses.

## 🚀 Run it

No install and no build. Download the code and start any small web server in the folder:

```bash
git clone https://github.com/TahirMansuri/Ludo-Mania.git
cd Ludo-Mania
python3 -m http.server 8000
```

Then open **http://localhost:8000** in a browser. Opening `index.html` directly will not work, because browsers block the pictures.

To check the rules (needs Node.js):

```bash
node rules.test.js
```

It plays 9,000 full matches and confirms that no colour has an advantage.

## 🧩 Inside the code

| File | What it holds |
|---|---|
| 📏 `rules.js` | The rules of ludo and how the computer thinks |
| 🎮 `game.js` | Board, tokens, dice, camera, turns and sound |
| 🌳 `village.js` | The courtyard and everything in it |
| 💬 `lines.js` | Text in three languages and the funny lines |
| 🧍 `people.js`, `men.js` | The people and how they move |
| 🧪 `rules.test.js` | Tests for the rules |

Want a new joke? Add a line to `SAY` in `lines.js`. Changes are listed in [CHANGELOG.md](CHANGELOG.md) (in Hindi).

## 👨‍💻 Developer

<table><tr>
<td><img src="dev.webp" alt="Tahir Husen Najir Mansuri" width="110"></td>
<td><b>Tahir Husen Najir Mansuri</b><br>Lead System Engineer · Head of Department · Assistant Professor<br>📍 Shahada, Maharashtra, India<br><a href="https://github.com/TahirMansuri">github.com/TahirMansuri</a></td>
</tr></table>

🏏 Also try **[Cricket Mania](https://play.cricketmania.workers.dev)**, 3D street cricket in the browser.

## 🙏 Thanks

People models: Microsoft Rocketbox (MIT) · Font: Baloo 2 · 3D: Three.js

<p align="center">⭐ <b>Enjoyed the game? Give the repo a star!</b></p>
