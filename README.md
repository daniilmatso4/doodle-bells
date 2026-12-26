# Doodle Bells · Ёлки-Палки

A Christmas drawing game for one phone, in English and Russian at the same time.

**Play:** https://daniilmatso4.github.io/doodle-bells/

1. Tap **START · СТАРТ** and read the secret word (it shows in both languages).
2. Draw it on paper. No talking, no letters.
3. When someone guesses it, tap the screen: green check, chime, next word.

500 words, no repeats until you have seen them all. On an iPhone, open the link in Safari, tap Share, then **Add to Home Screen** to get it as an app.

## Changing the words

Edit the lists in `tools/words/src/` (one `english | русский | ease` entry per line), then run:

```sh
node tools/build-words.mjs
```
