# Tap House Bourbon Loyalty site

The site for www.taphousega.com: a single page with the loyalty rules, this month's bonus-points bottles, and our Tap House Picks on the shelf.

## Changing the bottles

Everything about the bottles is in **`bottles.js`**. You don't need to touch any other file.

On GitHub:
1. Open `bottles.js` and click the pencil (Edit).
2. Change, add or delete a bottle. Each bottle is one line between `{` and `},`.
3. Click **Commit changes**. The site updates by itself in a minute or two.

To add a photo: open the `img/bottles` folder, click **Add file → Upload files**, and upload the photo. Then use its file name in `photo: "..."`.

Examples:
- Mark a bottle sold out: add `soldOut: true,` to its line.
- Every bottle on the site is a Tap House Pick, so give each new bottle `pick: true,` (that shows the gold tag).
- Rename the 10x section: change `bonusTitle` near the top.
- Show a Tap House Pick in the 10x section too: add `top: true,` to its line.

## Other files

- `index.html`: the page text (rules, hours, address)
- `styles.css`: colors and layout
- `app.js`: builds the bottle cards from `bottles.js`
- `img/`: logo and bottle photos

## 21+ age check

Visitors must enter their date of birth (MM/DD/YYYY) before seeing the site. Anyone under 21 is turned away. A passed check is remembered on that phone or computer for 30 days. The code is in `agegate.js`; you don't need to change it.
