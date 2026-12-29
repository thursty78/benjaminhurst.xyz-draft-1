// EVERYTHING YOU NEED TO EDIT IS IN THIS FILE.
// 1. Put your photos in the "photos" folder (JPG or WebP, about 2000px on the long side).
// 2. List them below. "alt" is a short description, used as the caption and by screen readers.
// "w" and "h" are the photo's width and height in pixels; they keep the archive steady while it loads.
// For a video, "video" is the MP4 file and "src" is the still shown before it plays.
// SERIES and ARCHIVE are separate lists. The same photo can be in both.

const SITE = {
  aboutPhoto: { src: "photos/about-2.jpg", alt: "A child in a Spider-Man mask and red jumper leaning in a blue doorway", w: 2000, h: 1500 },
  name: "Benjamin",
  about: "hello this is a picture of Benjamin, enjoy this online gallery",
  aboutSmall: "but not too much..........",   // smaller, after a big gap; leave empty to hide it
  email: "bennhurst78@gmail.com",
  instagram: "b.hurst32",           // your username without the @, or leave empty to hide it
  places: "London, Paris"           // under the Instagram; leave empty to hide it
};

// The index page, and the logo on the other pages, fade through these colours. Add more lines for more. Black is used once as a logo colour and once as a background; no logo colour repeats.
// background, text (logo and gothic B). Optional: small (a clearer shade for the small text).
// Background of every page except the index.
const PAGE_BACKGROUND = "#ffffff";
const WORK_BACKGROUND = "#ffffff"; // the Work page itself
// When the visitor's device is in dark mode, the white index and the pale pages use this instead.
const DARK = { background: "#000000", text: "#f4f4f1" };
const COLOUR_SECONDS = 10;
// outline: on the plain pages the logo gets an edge in its background colour. For black, white and very pale logos.
// In dark mode the dark logos get one by themselves.
const COLOURS = [
  { background: "#fcfcfa", text: "#111111" }, // white, black
  { background: "#3f529e", text: "#f6cc46" }, // blue, yellow (your cover)
  { background: "#bc333d", text: "#ffb8cf", small: "#ffe3ea" }, // red, soft pink (your cover)
  { background: "#0c2340", text: "#78be20", small: "#c4cacb" }, // Minnesota Timberwolves: navy, aurora green, silver
  { background: "#1fd1bf", text: "#8a0a94", small: "#3a3500" }, // triadic: turquoise, plum purple, dark olive
  { background: "#ff5a1f", text: "#000000", outline: true }, // orange, black
  { background: "#4f2683", text: "#ffc62f" }, // Minnesota Vikings: purple, gold
  { background: "#211f20", text: "#d83756", small: "#f0819a" }, // charcoal, pink (your cover)
  { background: "#ffffff", text: "#ceda52", small: "#5c6600", outline: true }, // white, lime (your cover)
  { background: "#064d3b", text: "#d65cff", small: "#ffd24a" }, // triadic: green, purple, gold
  { background: "#ffd60a", text: "#a1005f" }, // yellow, magenta
  { background: "#12239e", text: "#5ff0e0" }, // royal blue, aqua
  { background: "#ffb8d2", text: "#a00018" }, // pink, crimson
  { background: "#000000", text: "#f6cc46" }, // black, yellow (your cover)
  { background: "#0b3d2e", text: "#c8f560", outline: true }, // forest, lime
  { background: "#1c0f4a", text: "#ff9a3d" }, // indigo, orange
  { background: "#c9ccce", text: "#0a22d6" }, // silver, electric blue
  { background: "#bc333d", text: "#000000", outline: true }, // red, black (your cover)
  { background: "#2e0f6b", text: "#a98bff" }, // deep purple, periwinkle
  { background: "#000000", text: "#ff3b30" }, // black, red
  { background: "#1a2f8f", text: "#58d62b", small: "#ffa3ba" }, // triadic: blue, green, pink
  { background: "#ff5a1f", text: "#0a1a6e" }, // orange, navy
  { background: "#4a148c", text: "#ff9df2" }, // violet, orchid
  { background: "#c20a1b", text: "#fff4ec", outline: true }, // red, white
  { background: "#ffae00", text: "#6a12b8", small: "#00472f" }, // triadic: amber, purple, dark green
  { background: "#3b0a45", text: "#12a594" }, // plum, deep teal
  { background: "#285aa8", text: "#dbe8e4", outline: true }, // blue, pale green (your first cover)
  { background: "#cbb8ff", text: "#260a6e" }, // lilac, violet
  { background: "#ffd60a", text: "#111111", outline: true }, // yellow, black
  { background: "#0a1440", text: "#6fc3ff" } // midnight blue, sky
];

// Shown on the Work page. Photos that share a "shoot" sit together under that heading. "full: true" gives a photo the full width. Keep shoots oldest first. A series with no photos shows only the Back link; one with photos and no text scrolls like the archive. Add photos in the same form as ARCHIVE below.
const SERIES = [
  {
    title: "Jackbrvce",
    logo: { src: "photos/logo-jackbrvce.png", w: 544, h: 640 }, // shown instead of the title on its own page
    // The picture on the Work page. "at" is which part shows: 0% is its left edge, 100% its right.
    cover: { src: "photos/cover-jackbrvce-stickers.jpg", at: "50%" },
    dates: "2024–2026",
    text: "",
    photos: [
      { src: "videos/jackbrvce-paris.jpg", video: "videos/jackbrvce-paris.mp4", shoot: "Paris 2024", alt: "Jackbrvce film, Paris", w: 1920, h: 1080 },
      { src: "photos/jackbrvce-2.jpg", shoot: "Paris 2024", alt: "A man smiling in red mirrored sunglasses, with a woman sitting on a street cabinet behind him", w: 2000, h: 1326 },
      { src: "photos/jackbrvce-3.jpg", shoot: "Paris 2024", alt: "A man in red mirrored sunglasses leaning against a metal shutter", w: 2000, h: 1326 },
      { src: "photos/jackbrvce-4.jpg", shoot: "Paris 2024", alt: "A woman with long red hair in front of a garage door, with a man standing behind her", w: 2000, h: 1326 },
      { src: "photos/jackbrvce-5.jpg", shoot: "Paris 2024", alt: "Two people sitting on a stone bench in front of yellow flowers on a cobbled square", w: 2000, h: 1326 },
      { src: "photos/jackbrvce-6.jpg", shoot: "Paris 2024", alt: "A woman walking down a Paris street, with a man standing by parked emergency vans", w: 2000, h: 1326 },
      { src: "photos/jackbrvce-1.jpg", shoot: "Paris 2024", full: true, alt: "Two people in black Jackbrvce T-shirts leaning on a railing under a graffitied metro bridge", w: 2000, h: 1326 },
      { src: "photos/jackbrvce-7.jpg", shoot: "Paris 2024", alt: "Two women in grey Jackbrvce tracksuits against a cream wall", w: 1326, h: 2000 },
      { src: "photos/jackbrvce-8.jpg", shoot: "Paris 2024", alt: "Two people in grey Jackbrvce hoodies in front of a dark metal shutter", w: 1326, h: 2000 },
      { src: "photos/jackbrvce-9.jpg", shoot: "Paris 2024", alt: "Two men in grey Jackbrvce tracksuits standing in a Paris street", w: 1326, h: 2000 },
      { src: "photos/jackbrvce-10.jpg", shoot: "Paris 2024", alt: "A film crew and models in grey tracksuits waiting outside a yellow and a red shopfront in Paris", w: 2000, h: 1326 },
      { src: "photos/jackbrvce-11.jpg", shoot: "Paris 2024", alt: "Four people in white Jackbrvce T-shirts with a street tattoo stand in front of a metal shutter in Paris", w: 2000, h: 1326 },
      { src: "photos/jackbrvce-12.jpg", shoot: "Paris 2024", alt: "A man in a white Jackbrvce T-shirt having his leg tattooed on the street", w: 1326, h: 2000 },
      { src: "photos/jackbrvce-13.jpg", shoot: "Paris 2024", alt: "A man in a white Jackbrvce T-shirt standing among passers-by outside a sweet shop in Paris", w: 1326, h: 2000 },
      { src: "photos/jackbrvce-14.jpg", shoot: "Paris 2024", alt: "A group of friends talking at a street corner by La Chapelle metro in Paris", w: 2000, h: 1326 },
      { src: "photos/jackbrvce-london-1.jpg", shoot: "London 2026", alt: "Five people in Jackbrvce tops leaning on the walls of a graffitied footbridge at night", w: 1326, h: 2000 },
      { src: "photos/jackbrvce-london-2.jpg", shoot: "London 2026", alt: "Two people in Jackbrvce tracksuits on a graffitied staircase at night", w: 1326, h: 2000 },
      { src: "photos/jackbrvce-london-3.jpg", shoot: "London 2026", alt: "Five people in Jackbrvce tops standing together inside a caged footbridge", w: 2000, h: 1326 },
      { src: "photos/jackbrvce-london-4.jpg", shoot: "London 2026", alt: "Two people in red and blue Jackbrvce T-shirts by a zebra crossing at night", w: 2000, h: 1326 },
      { src: "photos/jackbrvce-london-5.jpg", shoot: "London 2026", alt: "Two people in red and blue Jackbrvce T-shirts standing on a kerb at night", w: 1326, h: 2000 }
    ]
  },
  {
    title: "BBF",
    cover: { src: "photos/cover-bbf.jpg", at: "58%" },
    dates: "2024",
    text: "Sample text. A sentence or two about BBF.",
    photos: [
      { src: "videos/bbf-caps.jpg", video: "videos/bbf-caps.mp4", alt: "BBF Caps", w: 1920, h: 1080 }
    ]
  },
  {
    title: "Edition 1",
    cover: { src: "photos/cover-edition-1.jpg", whole: "#0b233f", mark: "#78be20" }, // whole: never cropped, with this colour filling the rest; mark: the gothic B at the bottom
    dates: "2026",
    text: "",
    // Opens as a magazine to flick through. Each line in pages is one opening (two facing pages):
    // one wide photo across both pages, two tall photos side by side, or a page from the printed zine.
    // "at" picks which part of a wide photo shows when it is trimmed to one page: 0% is its left edge, 100% its right.
    // Photos named here must also be in the photos list below, which is the "All photos" view.
    magazine: {
      cover: "photos/edition-1-cover-wolves.jpg",
      colour: "#0c2340", // inside and back covers
      pages: [
        [{ src: "photos/edition-1-note.png", side: "right", alt: "Editors note. Hello Im Benjamin, im the editor, the photographer and the writer. I present to you the first edition of Benjamin. enjoy it, but not too much.... -Benjamin" }],
        [{ src: "photos/edition-1-worlds-game.jpg", alt: "The World’s Game, over a red flare lighting up a crowd at night. There’s not that many things that get people excited nowadays except creating their own finsta or outnicheing you on their letterboxd but football will always remains at the top of that list. This collection of photographs shows how the worlds game brings people together, no matter what time of day." }],
        ["photos/edition-1-1.jpg"],
        ["photos/edition-1-3.jpg"],
        [{ src: "photos/edition-1-ad.jpg", alt: "Black and white advert of friends blurred on a train at night: I fare evade in #myhursts. BenjaminHurst" }],
        ["photos/edition-1-9.jpg"],
        ["photos/edition-1-11.jpg", { src: "photos/edition-1-15.jpg", at: "24.6%", alt: "Two men in caps painting canvases in an artist's studio" }]
      ]
    },
    photos: [
      { src: "photos/edition-1-5.jpg", shoot: "The World's Game", alt: "A red flare lighting up a crowd and a terrace of buildings at night", w: 1280, h: 849 },
      { src: "photos/edition-1-1.jpg", shoot: "The World's Game", alt: "A man in a red Spain shirt with his head tipped back and hands pressed together in a street crowd at dusk", w: 2000, h: 1326 },
      { src: "photos/edition-1-3.jpg", shoot: "The World's Game", alt: "A crowd filming on their phones as an England flag waves through smoke", w: 2000, h: 1326 },
      { src: "photos/edition-1-9.jpg", shoot: "Aussie Eyes", alt: "A man in a black hood sitting among canvases in an artist's studio", w: 2000, h: 1325 },
      { src: "photos/edition-1-11.jpg", shoot: "Aussie Eyes", alt: "Visitors in a vast dark gallery hall lit by tall windows", w: 1326, h: 2000 },
      { src: "photos/edition-1-15.jpg", shoot: "Aussie Eyes", alt: "Two men in caps painting canvases in an artist's studio, seen over a laptop", w: 2000, h: 1325 }
    ]
  },
  // Not out yet: shown as one long black bar (the number is its width; add more numbers for more bars). Anyone can read this file,
  // so don't write the real name here until it is public. Then swap "redacted" for a normal title.
  {
    title: "",
    redacted: [5.2],
    sign: "Coming soon", // written on the black strip
    dates: "2027",
    text: "",
    photos: []
  }
];

// The archive page always runs from the newest year down to the oldest.
// "columns" (optional) moves one photo on a computer: the first of the 12 columns it covers, then how many.
const ARCHIVE = [
  {
    year: "2026",
    photos: [
      { src: "photos/archive-2026-4.jpg", alt: "Someone in a black durag lying on a bed by a window, looking at a phone, with photos and posters on the walls", w: 2000, h: 1326 },
      { src: "photos/archive-2026-5.jpg", columns: "1 / span 3", alt: "Two friends play-fighting in front of a white door, one glancing at the camera", w: 2000, h: 1326 },
      { src: "photos/archive-2026-6.jpg", alt: "A football match under floodlights, seen from high in a full stadium", w: 1280, h: 849 },
      { src: "photos/archive-2026-7.jpg", alt: "Two people sitting on the Tube, one wearing a printed face mask and one in a shiny yellow jacket with a hand over their mouth", w: 2000, h: 1326 },
      { src: "photos/archive-2026-8.jpg", alt: "Someone in a white shirt and tie eating chicken at a cluttered table, holding a bottle of rum", w: 2000, h: 1326 },
      { src: "photos/archive-2026-9.jpg", alt: "Someone wearing a printed face mask in a dark, crowded party", w: 2000, h: 1326 },
      { src: "photos/archive-2026-10.jpg", alt: "Someone in a hooded puffer jacket beside a bus stop at night while another person points at the timetable", w: 2000, h: 1287 },
      { src: "photos/archive-2026-11.jpg", alt: "People asleep and laughing on the top deck of a night bus with yellow handrails", w: 2000, h: 1206 },
      { src: "photos/archive-2026-12.jpg", alt: "Someone in a suit jacket over a Spider-Man top holding a phone to their ear in a club", w: 2000, h: 1196 },
      { src: "photos/archive-2026-20.jpg", alt: "Blurred crowd in costume under the lights of a convention hall", w: 2000, h: 1326 },
      { src: "photos/archive-2026-21.jpg", alt: "Blur of a red and orange feathered costume with streaks of light", w: 2000, h: 1326 },
      { src: "photos/archive-2026-22.jpg", alt: "Man in a black puffer jacket and earphones on a wet Westminster Bridge", w: 2000, h: 1326 },
      { src: "photos/archive-2026-23.jpg", alt: "Low sun behind clouds over dark London rooftops", w: 2000, h: 1326 },
      { src: "photos/archive-2026-24.jpg", alt: "Man in a hooded jacket making a peace sign at a station platform entrance", w: 2000, h: 1326 },
      { src: "photos/archive-2026-25.jpg", alt: "Man in a white shirt crouching by an open oven with a burnt pie", w: 2000, h: 1326 },
      { src: "photos/archive-2026-14.jpg", alt: "A green and white Lime bike lit by flash on a dark road", w: 2000, h: 1326 },
      { src: "photos/archive-2026-2.jpg", alt: "A man in a patterned shirt standing on the edge of a terrace roof, looking at his phone, against a pale blue sky", w: 1280, h: 849 },
      { src: "photos/archive-2026-3.jpg", alt: "Blurred view of friends sitting together on a train at night, one in a striped jumper", w: 2000, h: 1326 },
      { src: "photos/edition-1-15.jpg", alt: "Two men in caps painting large canvases in a cluttered artist's studio", w: 2000, h: 1325 },
      { src: "photos/archive-2026-1.jpg", alt: "A man in a black hood sitting in front of a large painting of a man with a sword in a busy artist's studio", w: 2000, h: 1326 }
    ]
  },
  {
    year: "2025",
    photos: [
      { src: "photos/archive-2025-1.jpg", alt: "Blur of red cloth with streaks of golden lights at night", w: 2000, h: 1326 },
      { src: "photos/archive-2025-2.jpg", alt: "Someone in a navy jacket filming with a vintage film camera on a Paris street", w: 1326, h: 2000 },
      { src: "photos/archive-2025-3.jpg", alt: "Two friends with their arms around each other at night, one in a blue France shirt giving a thumbs up", w: 2000, h: 1326 },
      { src: "photos/archive-2025-4.jpg", alt: "The back of someone with dark curly hair sitting at an outdoor table with bread and cola", w: 1326, h: 2000 },
      { src: "photos/archive-2025-5.jpg", alt: "Someone in sunglasses and a navy polo shirt standing beside a flaming barbecue", w: 1326, h: 2000 },
      { src: "photos/archive-2025-6.jpg", alt: "Empty Guinness glasses on a pub step between red and pink suede shoes", w: 2000, h: 1326 },
      { src: "photos/archive-2025-7.jpg", alt: "The pitch and stands of the Parc des Princes at night after a Champions League match", w: 2000, h: 1326 },
      { src: "photos/archive-2025-8.jpg", columns: "5 / span 8", alt: "The Eiffel Tower and Paris rooftops under heavy clouds", w: 2000, h: 1326 }
    ]
  },
  {
    year: "2024",
    photos: [
      { src: "photos/archive-2024-1.jpg", alt: "Someone in a pink cap with a backpack walking along a coast road towards rocky islands", w: 2000, h: 1326 },
      { src: "photos/archive-2024-2.jpg", alt: "Someone in a pink cap and a white T-shirt looking at a phone on a busy beach, the horizon tilted", w: 1392, h: 1960 },
      { src: "photos/archive-2024-3.jpg", alt: "Someone with curly hair drinking from a glass in front of an open window at dusk", w: 2000, h: 1326 },
      { src: "photos/archive-2024-4.jpg", alt: "Cars and lamp posts silhouetted against a pink and orange sunset by a harbour", w: 2000, h: 1326 },
      { src: "photos/archive-2024-5.jpg", alt: "Two friends on a bed and a cushion, one in a grey hood with a laptop, the other in a BBF cap holding a small camera", w: 1326, h: 2000 },
      { src: "photos/archive-2024-6.jpg", columns: "1 / span 4", alt: "Someone in a BBF cap and black hoodie by an RER sign in front of the Grande Arche in Paris", w: 1326, h: 2000 },
      { src: "photos/archive-2024-7.jpg", columns: "6 / span 7", alt: "Someone in a Jackbrvce beanie sitting on a bed with a laptop covered in QR codes, in a room full of graffiti and stickers", w: 2000, h: 1326 }
    ]
  }
];
