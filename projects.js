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
  {
    title: "Staff Collection",
    type: "Weapons",
    text: "A set of fantasy staff and wand designs.",
    stats: {},
    wide: true,
    images: [["staffs.png", "Overview"]],
  },
  {
    title: "Fantasy Blades",
    type: "Weapons",
    text: "A set of ornate swords and a scythe.",
    stats: {},
    wide: true,
    images: [["swords.png", "Overview"]],
  },
  {
    title: "Bolt-Action Rifle",
    type: "Weapons",
    text: "A textured wood and steel rifle.",
    stats: {},
    wide: true,
    images: [["rifle.png", "Overview"]],
  },
];
