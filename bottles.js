/*
  THE TAP HOUSE BOURBON LOYALTY: BOTTLE LIST
  ------------------------------------------
  This is the only file you need to edit to change the bottles on the site.

  To ADD a bottle: copy one { ... }, block, paste it, and change the words.
  To REMOVE a bottle: delete its whole { ... }, block.
  To mark a bottle SOLD OUT: add   soldOut: true,
  Photos go in the img/bottles folder. Use the file name in "photo".

  Fields (leave any out if you don't need them):
    name     the bottle name
    nickname the pick's name, like "Bardstown Boujee" (shows in gold)
    pick     true for a Tap House Pick (shows a gold badge). Every bottle on the site is one.
    isNew    true to show a "New" tag
    photo2   a second photo (like the back label, or the set together), shown when someone taps the bottle
    details  short facts, like ["9 Year", "110 Proof", "186 Bottles"]
    price    like "$64.99"
    points   like "10x Points". A pick below with points also shows at the top of the 10x section.
    photo    file name in img/bottles
    type     bourbon, rye, tequila or whiskey (used by the filter buttons)
    search   words to search on taphouseliquor.com (the card links there)
    link     the bottle's own page on taphouseliquor.com. If it's there, the card links to it instead of the search.
    shop     false to hide the "Find it online" button (for a bottle with no online page yet)
    about    a sentence shown only when someone taps the bottle
    notes    short lines shown on the card, like ["Sold together as a two-bottle set"]
    priceNote  shown where the price goes when there's no price, like "On sale Mon Dec 7, 5 PM"
    showFrom when the bottle first shows on the site, store time (Eastern), like "2026-12-06 11:00".
             Before then it's hidden. A mistyped date keeps it hidden. Leave it out to show it now.
*/

// Link for the "Check your rank" buttons (the pop-up uses it too)
var RANK_LINK = "https://script.google.com/macros/s/AKfycbw-ZimsVjAs_Vt2_SmmrAyR9WkTjwg-35QsbsZHpmUQUSMrEXjUQNadeFWz2DlHhN8m/exec";

window.SITE = {
  rankLookup: RANK_LINK,

  // Title for the bonus-points section. Change it each month.
  bonusTitle: "December's 10x points bottles",

  // Pop-up shown once per visit, after the 21+ check.
  // You can list more than one. The first one that's live right now is the one that shows.
  //   showFrom  when it starts, store time (Eastern), like "2026-12-06 11:00". Leave out to start now.
  //   lastDay   the last day it shows (year-month-day, store time). After that it stops by itself.
  //   note      a smaller second line (optional)
  //   photo     a photo from img/bottles (optional)
  //   href      where the button goes, like "#barrels" (optional; without it the button just closes)
  // To turn one off sooner, delete its whole { ... }, block.
  popup: [
    {
      heading: "Last 2 days to earn points",
      body: "Points close December 31. Bourbon Day is Saturday, January 23.",
      button: "Got it",
      lastDay: "2026-12-30",
    },
    {
      heading: "Last day to earn points",
      body: "Points close today, December 31. Bourbon Day is Saturday, January 23.",
      button: "Got it",
      showFrom: "2026-12-31 00:00",
      lastDay: "2026-12-31",
    },
    {
      heading: "Bourbon Day is Saturday, January 23",
      body: "Points closed December 31. Check your rank to see where you stand.",
      button: "Check your rank",
      href: RANK_LINK,
      showFrom: "2027-01-01 00:00",
      lastDay: "2027-01-23",
    },
  ],
};

window.BONUS_BOTTLES = [
  { name: "River Roots 8 Year", type: "bourbon", pick: true, price: "$104.99", points: "10x Points", photo: "river-roots-8.jpg", search: "River Roots" },
  { name: "Frey Ranch Four Grain Single Barrel", type: "bourbon", pick: true, price: "$89.99", points: "10x Points", photo: "frey-ranch-four-grain.jpg", search: "Frey Ranch Single Barrel" },
  { name: "Shortbarrel The Bee's Knees", type: "bourbon", pick: true, price: "$109.99", points: "10x Points", photo: "shortbarrel-bees-knees.jpg", search: "Shortbarrel" },
  { name: "Jypsi Whiskey 8 Year", type: "bourbon", pick: true, price: "$79.99", points: "10x Points", photo: "jypsi-8.jpg", search: "Jypsi" },
  { name: "Elijah Craig Private Barrel Holy Proof", type: "bourbon", pick: true, price: "$84.99", points: "10x Points", photo: "elijah-craig-holy-proof.jpg", search: "Elijah Craig Private Barrel" },
  { name: "Pinhook Single Barrel 10 Year Vertical Series", type: "bourbon", pick: true, price: "$94.99", points: "10x Points", photo: "pinhook-10-vertical.jpg", search: "Pinhook" },
  { name: "Woodford Double Oaked Barrel Proof", type: "bourbon", pick: true, price: "$99.99", points: "10x Points", photo: "woodford-double-oaked-bp.jpg", search: "Woodford Double Oaked" },
  { name: "Frey Ranch Single Barrel Rye", type: "rye", pick: true, points: "10x Points", photo: "frey-ranch-rye.jpg", search: "Frey Ranch Rye" },
  { name: "High Wire Jimmy Red Private Selection", type: "bourbon", pick: true, points: "10x Points", photo: "high-wire-jimmy-red.jpg", search: "Jimmy Red" },
];

window.SINGLE_BARRELS = [
  // Holiday two-bottle set (shows from Sun Dec 6, 11 AM Eastern)
  { name: "Weller Full Proof", type: "bourbon", pick: true, isNew: true, details: ["Wheated Bourbon"], notes: ["Sold together as a two-bottle set"], priceNote: "On sale Mon Dec 7, 5 PM", photo: "weller-full-proof-tap-house-pick.jpg", photo2: "holiday-picks-pair.jpg", shop: false, showFrom: "2026-12-06 11:00" },
  { name: "Green River Wheated Single Barrel", nickname: "Mallory's Pick", type: "bourbon", pick: true, isNew: true, details: ["Wheated Bourbon", "Single Barrel"], about: "Named for Mallory on our team, who helped pick it.", notes: ["Sold together as a two-bottle set"], priceNote: "On sale Mon Dec 7, 5 PM", photo: "mallorys-pick-green-river.jpg", photo2: "holiday-picks-pair.jpg", shop: false, showFrom: "2026-12-06 11:00" },

  // Newest Tap House Picks (fall 2026)
  { name: "Penelope Estate Collection Single Barrel", nickname: "T36", type: "bourbon", pick: true, isNew: true, points: "10x Points", details: ["10 Year", "104 Proof", "90 Bottles"], price: "$99.99", photo: "penelope-t36.jpg", link: "https://taphouseliquor.com/shop/product/penelope-single-barrel-estate-collection-tap-house-pick/6b05e65ca8836dcbe340721e" },
  { name: "Company Distilling Single Barrel, Cherry Wood Finish", type: "whiskey", pick: true, isNew: true, points: "10x Points", details: ["Tennessee Whiskey", "Cherry Wood Finish", "127.6 Proof"], price: "$69.99", photo: "company-cherry-wood.jpg", photo2: "company-cherry-wood-signed.jpg", search: "Company Distilling" },
  { name: "Rare Character Single Barrel, Kentucky Straight Bourbon", nickname: "T.A.S.S.A.", type: "bourbon", pick: true, isNew: true, points: "10x Points", details: ["11 Yr 1 Mo", "118.7 Proof", "Cask Strength"], price: "$109.99", photo: "rare-character-tassa.jpg", search: "Rare Character" },
  { name: "Blue Note Honey Rye Cask", type: "rye", pick: true, isNew: true, points: "10x Points", details: ["Honey Barrel Finish", "120.3 Proof", "Cask Strength"], price: "$69.99", photo: "blue-note-honey-rye.jpg", search: "Blue Note" },
  { name: "Bardstown Bourbon Co. Wheated Single Barrel", nickname: "Bardstown Boujee", type: "bourbon", pick: true, isNew: true, points: "10x Points", details: ["Wheated", "127.6 Proof"], price: "$79.99", photo: "bardstown-boujee.jpg", search: "Bardstown Bourbon" },

  { name: "Chicken Cock", type: "bourbon", pick: true, details: ["5 Yr 2 Mo", "121.34 Proof", "90 Bottles"], price: "$59.99", photo: "chicken-cock.jpg", search: "Chicken Cock" },
  { name: "Sagamore Barrel Select", type: "rye", pick: true, details: ["9 Year", "110 Proof", "186 Bottles"], price: "$64.99", photo: "sagamore-barrel-select.jpg", search: "Sagamore" },
  { name: "Smoke Wagon", type: "bourbon", pick: true, details: ["8 Year", "118 Proof", "96 Bottles"], price: "$99.99", photo: "smoke-wagon-8.jpg", search: "Smoke Wagon" },
  { name: "Old Ezra 7 Year", type: "bourbon", pick: true, details: ["117 Proof", "210 Bottles"], price: "$64.99", photo: "old-ezra-7.jpg", search: "Old Ezra" },
  { name: "Nashville Barrel Co. Rye", type: "rye", pick: true, details: ["7 Year", "109.48 Proof", "102 Bottles"], price: "$79.99", photo: "nashville-barrel-rye.jpg", search: "Nashville Barrel" },
  { name: "Nashville Barrel Bourbon", type: "bourbon", pick: true, details: ["11 Yr 10 Mo", "118.76 Proof", "120 Bottles"], price: "$184.99", photo: "nashville-barrel-bourbon.jpg", search: "Nashville Barrel" },
  { name: "Nashtucky by Nashville Barrel Co.", type: "bourbon", pick: true, details: ["7 Yr 2 Mo", "122.34 Proof", "96 Bottles"], price: "$79.99", photo: "nashtucky-7.jpg", search: "Nashtucky" },
  { name: "Jeptha Creed Wheated", type: "bourbon", pick: true, details: ["7 Yr 1 Mo", "125.54 Proof", "156 Bottles"], price: "$69.99", photo: "jeptha-creed-wheated.jpg", search: "Jeptha Creed" },
  { name: "Penelope Project X, PX Sherry Cask", type: "bourbon", pick: true, details: ["6+ Years", "112 Proof", "156 Bottles"], price: "$74.99", photo: "penelope-project-x.jpg", search: "Penelope" },
  { name: "ASW Fiddler Antique Rye", type: "rye", pick: true, details: ["8 Yr 4 Mo", "116.8 Proof", "168 Bottles"], price: "$99.99", photo: "asw-fiddler-antique-rye.jpg", search: "Fiddler" },
  { name: "Knob Creek Cask Strength", type: "bourbon", pick: true, details: ["9 Yr 8 Mo", "124 Proof", "138 Bottles"], price: "$64.99", photo: "knob-creek-cask.jpg", search: "Knob Creek" },
  { name: "El Tesoro Single Barrel Tequila", type: "tequila", pick: true, details: ["80 Proof", "240 Bottles"], price: "$84.99", photo: "el-tesoro.jpg", search: "El Tesoro" },
  { name: "Elliott Brothers Reserve", type: "whiskey", pick: true, details: ["10 Year", "Malbec Cask", "128 Proof"], price: "$139.99", photo: "elliott-brothers.jpg", search: "Elliott Brothers" },
  { name: "Dark Arts Whisky", type: "whiskey", pick: true, details: ["11 Yr 5 Mo"], price: "$169.99", photo: "dark-arts.jpg", search: "Dark Arts" },
  { name: "Larceny Barrel Proof", type: "bourbon", pick: true, details: ["7 Year", "126 Proof"], price: "$69.99", photo: "larceny-bp.jpg", search: "Larceny Barrel Proof" },
  { name: "Hogsworth Bourbon & Armagnac Barrel Select", type: "bourbon", pick: true, price: "$59.99", photo: "hogsworth.jpg", search: "Hogsworth" },
  { name: "Rare Character Single Barrel Series", type: "whiskey", pick: true, details: ["20 Yr 11 Mo", "American Light Whiskey"], photo: "rare-character.jpg", search: "Rare Character" },
];
