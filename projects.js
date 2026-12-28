// Edit this file to change the name, the text, or to add new pieces.
const SITE = {
  studio: "trueone",
  about: "trueone creates high-poly weapons, armour, hair and clothing. Our work focuses on clear shapes, hand-crafted detail and a style that stands out. The designs on this site are just for display. Need something for your game? We can make models that meet Roblox's triangle and texture requirements. Looking for something for your project? Message us on Discord.",
  contact: "Discord: tristana1909",
};

// images: [file in the images folder, label]. The first one is the cover.
const PROJECTS = [
  {
    title: "Veyrskald, Storm Dragon",
    owner: "trueone",
    model: "dragon.js",
    start: [-0.75, 1.25],
    type: "Creatures",
    text: "An original dragon in flight, sculpted in high detail for display, not for use in-game. The triangle count is for the original; the 3D view is a lighter preview.",
    stats: { "Triangles": "about 6.2 million", "3D preview": "about 89,000 triangles" },
    wide: true,
    images: [["dragon_hero.jpg", "Hero"], ["dragon_head.jpg", "Head"], ["dragon_side.jpg", "Side"], ["dragon_above.jpg", "From above"], ["dragon_wireframe.jpg", "Wireframe (3D view)"]],
  },
  {
    title: "Ember Greatsword",
    owner: "trueone",
    model: "sword.js",
    start: [0.35, 1],
    type: "Weapons",
    text: "A glowing greatsword with engraved runes, a cloth-wrapped grip and a spiked pommel. Made as a high-poly display piece, with a lighter version built to Roblox's triangle and texture limits. The 3D view shows the Roblox version.",
    stats: { "High-poly": "about 134,000 triangles", "Roblox version": "1,094 triangles", "Textures": "1024 × 1024" },
    images: [["ember_hero.jpg", "Hero"], ["ember_blade.jpg", "Blade"], ["ember_handle.jpg", "Handle"], ["ember_wireframe.jpg", "Wireframe (Roblox version)"]],
    credit: "3D model by trueone, based on a reference design.",
  },
  {
    title: "Plate Armour",
    owner: "trueone",
    type: "Armour",
    text: "An armour set with painted wear, stitching and chainmail.",
    stats: { "Triangles": "3,280", "Textures": "4 maps at 1024", "Format": "FBX" },
    images: [["armor_hero.jpg", "Hero"], ["armor_front.jpg", "Front"], ["armor_side.jpg", "Side"], ["armor_back.jpg", "Back"], ["armor_wireframe.jpg", "Wireframe"]],
  },
  {
    title: "Valerio Notturno",
    owner: "trueone",
    type: "Clothing",
    text: "An original classic Shirt and Pants outfit, shown on an R6 rig with custom 3D hair and collar.",
    stats: { "Templates": "585 × 559", "Hair": "2,638 triangles", "Collar": "540 triangles" },
    images: [["valerio_threequarter.jpg", "Three-quarter"], ["valerio_front.jpg", "Front"], ["valerio_side.jpg", "Side"], ["valerio_back.jpg", "Back"], ["valerio_closeup.jpg", "Close-up"], ["valerio_sheet.jpg", "All views"]],
  },
  {
    title: "Giorno Giovanna (fan art)",
    type: "Clothing",
    text: "Fan art by trueone. Giorno Giovanna is from JoJo's Bizarre Adventure by Hirohiko Araki. Not official and not for sale.",
    stats: {},
    wide: true,
    images: [["giorno_fanart.jpg", "All views"]],
  },
  {
    title: "Reaper Scythe",
    owner: "trueone",
    model: "model.js",
    type: "Weapons",
    text: "A high-detail showcase model, not for use in-game. The stats are for the original; the 3D view is a lighter preview.",
    stats: { "Triangles": "about 2.2 million", "Textures": "4K", "Parts": "30" },
    images: [["scythe_full.jpg", "Full"], ["scythe_head.jpg", "Blade and head"], ["scythe_pommel.jpg", "Pommel"], ["scythe_reference.webp", "Reference sheet"]],
    credit: "3D model by trueone. Fan-made, based on a scythe design from Elden Ring by FromSoftware. Not official.",
  },
];
