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
    points   like "10x Points"
    top      true to also show the pick up in the 10x points section
    photo    file name in img/bottles. Leave it out to show the Tap House logo until there's a photo.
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
  bonusTitle: "2027's 10x points bottles",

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

// Extra bonus bottles that are NOT in the list below (none right now)
window.BONUS_BOTTLES = [
];

// 2027 Tap House Picks: every one earns 10x points (owner's list, Jan 1, 2027)
window.SINGLE_BARRELS = [
  // Shown in the 10x section too
  { name: "Green River Wheated Single Barrel", nickname: "Mallory's Pick", type: "bourbon", pick: true, top: true, points: "10x Points", price: "$55.99", isNew: true, details: ["Wheated Bourbon", "Single Barrel"], about: "Named for Mallory on our team, who helped pick it.", photo: "mallorys-pick-green-river.jpg", shop: false },
  { name: "Rare Character Single Barrel, Kentucky Straight Bourbon", nickname: "T.A.S.S.A.", type: "bourbon", pick: true, top: true, isNew: true, points: "10x Points", details: ["11 Yr 1 Mo", "118.7 Proof", "Cask Strength"], price: "$109.99", photo: "rare-character-tassa.jpg", search: "Rare Character" },
  { name: "Jack Daniel's Single Barrel Barrel Proof Rye", type: "rye", pick: true, top: true, points: "10x Points", details: ["Barrel Proof"], price: "$64.99", photo: "jack-daniels-bp-rye.jpg", link: "https://taphouseliquor.com/shop/product/jack-daniels-rye-store-pick/647fedf5608ea127cc77cc9c" },
  { name: "Bardstown Bourbon Co. Wheated Single Barrel", nickname: "Bardstown Boujee", type: "bourbon", pick: true, top: true, isNew: true, points: "10x Points", details: ["Wheated", "127.6 Proof"], price: "$79.99", photo: "bardstown-boujee.jpg", search: "Bardstown Bourbon" },
  { name: "Blue Note Honey Rye Cask", type: "rye", pick: true, top: true, isNew: true, points: "10x Points", details: ["Honey Barrel Finish", "120.3 Proof", "Cask Strength"], price: "$69.99", photo: "blue-note-honey-rye.jpg", search: "Blue Note" },
  { name: "Company Distilling Single Barrel, Cherry Wood Finish", type: "whiskey", pick: true, top: true, isNew: true, points: "10x Points", details: ["Tennessee Whiskey", "Cherry Wood Finish", "127.6 Proof"], price: "$69.99", photo: "company-cherry-wood.jpg", photo2: "company-cherry-wood-signed.jpg", search: "Company Distilling" },
  { name: "River Roots 8 Year", type: "bourbon", pick: true, top: true, price: "$104.99", points: "10x Points", photo: "river-roots-8.jpg", search: "River Roots" },
  { name: "Woodford Double Oaked Barrel Proof", type: "bourbon", pick: true, top: true, price: "$99.99", points: "10x Points", photo: "woodford-double-oaked-bp.jpg", search: "Woodford Double Oaked" },

  // The rest, A to Z
  { name: "Angel's Envy Single Barrel", type: "bourbon", pick: true, points: "10x Points", price: "$79.99", photo: "angels-envy-single-barrel.jpg", link: "https://taphouseliquor.com/shop/product/angels-envy-private-selection-finished-in-port-wine-barrels-kentucky-straight-bourbon-whiskey-110-pf/60134d91b373cc7568154021" },
  { name: "ASW Fiddler Antique Rye", type: "rye", pick: true, points: "10x Points", details: ["8 Yr 4 Mo", "116.8 Proof", "168 Bottles"], price: "$99.99", photo: "asw-fiddler-antique-rye.jpg", search: "Fiddler" },
  { name: "Chicken Cock", type: "bourbon", pick: true, points: "10x Points", details: ["5 Yr 2 Mo", "121.34 Proof", "90 Bottles"], price: "$59.99", photo: "chicken-cock.jpg", search: "Chicken Cock" },
  { name: "El Tesoro Single Barrel Tequila", type: "tequila", pick: true, points: "10x Points", details: ["80 Proof", "240 Bottles"], price: "$84.99", photo: "el-tesoro.jpg", search: "El Tesoro" },
  { name: "Elijah Craig Private Barrel Holy Proof", type: "bourbon", pick: true, price: "$84.99", points: "10x Points", photo: "elijah-craig-holy-proof.jpg", search: "Elijah Craig Private Barrel" },
  { name: "Ezra Brooks Cask Strength", type: "bourbon", pick: true, points: "10x Points", details: ["Cask Strength"], price: "$49.99", photo: "ezra-brooks-cask.jpg", link: "https://taphouseliquor.com/shop/product/ezra-brooks-cask-strength-store-pick/60df2e2024df1828b6abc33d" },
  { name: "Frey Ranch Single Barrel Rye", type: "rye", pick: true, points: "10x Points", price: "$99.99", photo: "frey-ranch-rye.jpg", search: "Frey Ranch Rye" },
  { name: "High Wire Jimmy Red Private Selection", type: "bourbon", pick: true, points: "10x Points", price: "$79.99", photo: "high-wire-jimmy-red.jpg", search: "Jimmy Red" },
  { name: "Hogsworth Bourbon & Armagnac Barrel Select", type: "bourbon", pick: true, points: "10x Points", price: "$59.99", photo: "hogsworth.jpg", search: "Hogsworth" },
  { name: "Jeptha Creed Wheated", type: "bourbon", pick: true, points: "10x Points", details: ["7 Yr 1 Mo", "125.54 Proof", "156 Bottles"], price: "$69.99", photo: "jeptha-creed-wheated.jpg", search: "Jeptha Creed" },
  { name: "Jypsi Whiskey 8 Year", type: "bourbon", pick: true, price: "$79.99", points: "10x Points", photo: "jypsi-8.jpg", search: "Jypsi" },
  { name: "Knob Creek Cask Strength", type: "bourbon", pick: true, points: "10x Points", details: ["9 Yr 8 Mo", "124 Proof", "138 Bottles"], price: "$69.99", photo: "knob-creek-cask.jpg", search: "Knob Creek" },
  { name: "Nashtucky by Nashville Barrel Co.", type: "bourbon", pick: true, points: "10x Points", details: ["7 Yr 2 Mo", "122.34 Proof", "96 Bottles"], price: "$79.99", photo: "nashtucky-7.jpg", search: "Nashtucky" },
  { name: "Nashville Barrel Bourbon", type: "bourbon", pick: true, points: "10x Points", details: ["11 Yr 10 Mo", "118.76 Proof", "120 Bottles"], price: "$184.99", photo: "nashville-barrel-bourbon.jpg", search: "Nashville Barrel" },
  { name: "Nashville Barrel Co. Rye", type: "rye", pick: true, points: "10x Points", details: ["7 Year", "109.48 Proof", "102 Bottles"], price: "$79.99", photo: "nashville-barrel-rye.jpg", search: "Nashville Barrel" },
  { name: "Old Ezra 7 Year", type: "bourbon", pick: true, points: "10x Points", details: ["117 Proof", "210 Bottles"], price: "$69.99", photo: "old-ezra-7.jpg", search: "Old Ezra" },
  { name: "Penelope Project X, PX Sherry Cask", type: "bourbon", pick: true, points: "10x Points", details: ["6+ Years", "112 Proof", "156 Bottles"], price: "$74.99", photo: "penelope-project-x.jpg", search: "Penelope" },
  { name: "Rebel Cask Strength", type: "bourbon", pick: true, points: "10x Points", details: ["Cask Strength"], price: "$49.99", photo: "rebel-cask.jpg", link: "https://taphouseliquor.com/shop/product/rebel-cask-strength/60e602880485301ab6a4fb4c" },
  { name: "Sagamore Barrel Select", type: "rye", pick: true, points: "10x Points", details: ["9 Year", "110 Proof", "186 Bottles"], price: "$69.99", photo: "sagamore-barrel-select.jpg", search: "Sagamore" },
  { name: "Watershed Bottled in Bond Bourbon", type: "bourbon", pick: true, points: "10x Points", details: ["Bottled in Bond"], price: "$49.99", photo: "watershed-bib.jpg", link: "https://taphouseliquor.com/shop/product/watershed-straight-bourbon/60d21b0545c15b76f9262f2d" },

  // Still need a photo (add  photo: "file.jpg",  then move it up)
  { name: "ASW Fiddler Encore", type: "bourbon", pick: true, points: "10x Points", price: "$84.99", link: "https://taphouseliquor.com/shop/product/asw-fiddler-encore-bourbon-store-pick/67e59d8829c11651da601ecf" },
  { name: "Bardstown Bourbon Co. Single Barrel", type: "bourbon", pick: true, points: "10x Points", price: "$79.99", shop: false },
  { name: "Heaven's Door Single Barrel", type: "bourbon", pick: true, points: "10x Points", price: "$79.99", shop: false },
  { name: "Peerless Single Barrel", type: "bourbon", pick: true, points: "10x Points", price: "$99.99", link: "https://taphouseliquor.com/shop/product/peerless-tap-house-single-barrel/69fcfd3dda105a0001dfd366" },
  { name: "Puncher's Chance Private Barrel", type: "bourbon", pick: true, points: "10x Points", price: "$64.99", link: "https://taphouseliquor.com/shop/product/punchers-chance-private-barrel-tap-house/69fcf0a056dfa20001d261d8" },
  { name: "Rare Character Exceptional Series, Malt Whiskey", type: "whiskey", pick: true, points: "10x Points", price: "$189.99", link: "https://taphouseliquor.com/shop/product/rare-character-exceptional-series/6925df75ad63646dbcc66cbc" },
  { name: "Rare Character Exceptional Series, Wheated Whiskey", type: "whiskey", pick: true, points: "10x Points", price: "$249.99", shop: false },
  { name: "Remus Single Barrel Cask Strength", type: "bourbon", pick: true, points: "10x Points", details: ["Cask Strength"], price: "$59.99", link: "https://taphouseliquor.com/shop/product/remus-single-barrel-cask-strength-tap-house/69fcfe2109bfc90001bd6c64" },
  { name: "Shortbarrel Single Barrel Bourbon", type: "bourbon", pick: true, points: "10x Points", price: "$89.99", link: "https://taphouseliquor.com/shop/product/short-barrel-bourbon-zz-store/6362f0ee75e8756b744fff25" },
  { name: "Shortbarrel Single Barrel Rye", type: "rye", pick: true, points: "10x Points", price: "$69.98", link: "https://taphouseliquor.com/shop/product/short-barrel-single-bareel-rye-tap-house/69fcbd086dc07400016f46cc" },
  { name: "Starlight Carl T. Huber's, Tokaji Finish", type: "bourbon", pick: true, points: "10x Points", price: "$79.99", link: "https://taphouseliquor.com/shop/product/starlight-distillery-carl-t-hubers-tokaji-finished/6526ccc75388530eab8723fd" },
  { name: "Suerte Reposado Tequila", type: "tequila", pick: true, points: "10x Points", price: "$49.99", link: "https://taphouseliquor.com/shop/product/suerte-reposado-buena-tequil/6699ac4bf0c69067aa8abf37" },
  { name: "Yellowstone Single Barrel", type: "whiskey", pick: true, points: "10x Points", details: ["119 Proof"], price: "$59.99", link: "https://taphouseliquor.com/shop/product/yellowstone-119-proof-single-barrel-whiskey-store-pick/69fcf069d5339a00018b0147" },
];
