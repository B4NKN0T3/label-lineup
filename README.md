# Label Lineup

A small browser game based on the "Warm-Up: Label Lineup" activity from the
Cream of the Crop lesson plan (Educated Choices Program x Switch4Good).

You get two Nutrition Facts labels and two milks, and you have to work out
which label belongs to which milk. Three rounds, three lives.

- Round 1: soy milk vs whole milk
- Round 2: almond milk vs skim milk
- Round 3: oat milk vs rice milk

## Running it

There is no build step. Open `index.html` in a browser, or put the whole
folder on any static host (GitHub Pages, Netlify, etc).

## Files

- `index.html` - the page and the three screens (start, round, end)
- `style.css` - all styling, colours are from the Switch4Good brand book
- `milkgame.js` - milk data, rounds and game logic
- `img/` - milk pictures
- `logo.png` - Campus Action Now logo

## Changing the labels

The nutrition numbers are at the top of `milkgame.js` in the `milks` object.
They are typical values for one cup (240 mL) of each milk, not taken from
one specific brand. The % Daily Value column is calculated from them.

## License

The code is MIT licensed, see `LICENSE`.

The logo and the pictures in `img/` belong to Switch4Good and the Educated
Choices Program and are not covered by the MIT license.
