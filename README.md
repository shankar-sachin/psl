# FNFL

The website of the FNFL, part of the Pro Sports League: https://shankar-sachin.github.io/psl/

It's plain HTML, CSS and JavaScript with nothing to install. GitHub Pages serves the files in this folder as they are.

## Changing something

1. Edit the files in `src/`. Don't edit the `.html` files, they get overwritten.
   - `src/data.mjs`: teams, stadiums, helmet colors, games, dates, free agents
   - `src/pages.mjs`: the words and layout of each page
   - `src/art.mjs`: the helmet, jersey, field and map drawings
   - `assets/site.css` and `assets/site.js`: the look and the buttons
2. Run `node build.mjs`.
3. Commit and push to `main`.

To set the next Ultimate Bowl, change `next` in `src/data.mjs`. A countdown shows up by itself while the date is in the future.

## What is make-believe

The cart, orders, free-agent signings and promotions are saved in the visitor's own browser. Nothing is charged, shipped or sent anywhere. Ballots and sign-ups open the league's real Google and Microsoft forms.

## Credits

Fonts: League Gothic and Libre Franklin, both under the SIL Open Font License (see `assets/fonts`). Map shapes: [us-atlas](https://github.com/topojson/us-atlas), from US Census Bureau data.
