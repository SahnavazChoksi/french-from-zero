# French from zero

A free website for learning French from the very beginning, aimed at people preparing for TEF Canada or TCF Canada. You learn the sounds first, then how words are built, then how to make your own sentences.

**Live site:** https://sahnavazchoksi.github.io/french-from-zero/

## What it does

- **Sounds:** type any French word to see how each letter sounds, which letters are silent and how the mouth moves
- **Learn:** 30 short lessons, each with a quiz
- **Make sentences:** pick a person, verb and time, and see the correct sentence with the rule behind it
- **Check my sentence:** finds common beginner mistakes and explains them
- **Multiple choice and practice:** questions are made by grammar rules, so new ones appear every round, plus dictation, listening, speaking, numbers and a timed mock test
- **Translate:** speak French, English or Hindi, then open the translation in Google Translate
- **Saved:** bookmark words, sentences and questions

## Run it

Plain HTML, CSS and JavaScript. No build step and no server. Open `index.html`, or run `python3 -m http.server` in this folder.

| File | What is in it |
|---|---|
| `index.html` | Page and styles |
| `data.js` | Lessons, word lists and sounds |
| `bank.js` | Hand-written questions |
| `engine.js` | Spelling to sound, verb forms and sentence building |
| `gen.js` | Makes new questions |
| `check.js` | Finds common mistakes |
| `app.js`, `more.js` | The pages |

## Good to know

- Audio uses the French voices on your device. The speaking check works best in Chrome.
- Progress is saved in your browser only. There are no accounts.
- The sound guide follows rules, so rare words can be slightly off.
- The lessons reach roughly A2. The exams need more practice after that.

Made by Sahnavaz Choksi.
