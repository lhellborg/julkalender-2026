/*
 * ============================================================
 *  HÄR ÄNDRAR DU INNEHÅLLET I LUCKORNA
 * ============================================================
 *
 *  Varje lucka är antingen en BILD eller en INBJUDAN (med bild).
 *
 *  BILD:
 *    { typ: "bild", bild: "bilder/01.jpg", rubrik: "...", text: "..." }
 *    -> Lägg bildfilen i mappen "bilder" med samma namn.
 *       Tips: förminska bilderna till ca 1600 px bredd så laddar de snabbt.
 *
 *  INBJUDAN:
 *    { typ: "inbjudan", bild: "bilder/02.jpg", ikon: "☕", rubrik: "...", text: "...",
 *      nar: "...", var: "..." }
 *    -> "nar" och "var" kan lämnas tomma ("") om du inte vill visa dem.
 *
 *  Inbjudningarna gäller när som helst – inte bara i december.
 *
 *  Allt nedan är EXEMPEL – byt ut texterna mot era egna.
 */

const KALENDER = {
  ar: 2026,
  titel: "Julkalender",
  undertitel: "Till mamma och pappa",
  // Text som visas när man försöker öppna en lucka för tidigt
  forTidigt: "Tålamod! Den här luckan öppnas den {dag} december.",
};

const LUCKOR = {
  1: { typ: "bild", bild: "bilder/01.jpg", rubrik: "", text: "" },
  2: {
    typ: "inbjudan",
    bild: "bilder/02.jpg",
    ikon: "🌊",
    rubrik: "En dag vid havet",
    text: "En present från mig: vi åker till havet tillsammans, tar en promenad längs stranden och äter något gott.",
    nar: "När det passar er",
    var: "",
  },
  3: { typ: "bild", bild: "bilder/03.jpg", rubrik: "", text: "" },
  4: {
    typ: "inbjudan",
    bild: "bilder/04.jpg",
    ikon: "🌲",
    rubrik: "Skogspromenad med matsäck",
    text: "Vi tar en promenad i skogen med termos och något gott i ryggsäcken. Ni väljer skog!",
    nar: "När det passar er",
    var: "",
  },
  5: { typ: "bild", bild: "bilder/05.jpg", rubrik: "", text: "" },
  6: {
    typ: "inbjudan",
    bild: "bilder/06.jpg",
    ikon: "☕",
    rubrik: "Fika på kafé",
    text: "Jag bjuder på fika på ett mysigt kafé. Ni väljer bakelse!",
    nar: "När det passar er",
    var: "",
  },
  7: { typ: "bild", bild: "bilder/07.jpg", rubrik: "", text: "" },
  8: {
    typ: "inbjudan",
    bild: "bilder/08.jpg",
    ikon: "🥐",
    rubrik: "Baka tillsammans",
    text: "Vi bakar något gott ihop – bullar, en kaka eller pajer. Ni bestämmer vad!",
    nar: "När det passar er",
    var: "",
  },
  9: { typ: "bild", bild: "bilder/09.jpg", rubrik: "", text: "" },
  10: {
    typ: "inbjudan",
    bild: "bilder/10.jpg",
    ikon: "🍽️",
    rubrik: "Middag hos mig",
    text: "Ni är bjudna på middag. Jag lagar mat, ni behöver bara komma.",
    nar: "När det passar er",
    var: "",
  },
  11: { typ: "bild", bild: "bilder/11.jpg", rubrik: "", text: "" },
  12: {
    typ: "inbjudan",
    bild: "bilder/12.jpg",
    ikon: "🎲",
    rubrik: "Spelkväll",
    text: "Vi spelar sällskapsspel och äter godis. Förlorarna diskar!",
    nar: "När det passar er",
    var: "",
  },
  13: { typ: "bild", bild: "bilder/13.jpg", rubrik: "", text: "" },
  14: {
    typ: "inbjudan",
    bild: "bilder/14.jpg",
    ikon: "🎶",
    rubrik: "Konsert eller teater",
    text: "Vi går på en konsert eller en föreställning tillsammans. Jag fixar biljetterna.",
    nar: "När det passar er",
    var: "",
  },
  15: { typ: "bild", bild: "bilder/15.jpg", rubrik: "", text: "" },
  16: {
    typ: "inbjudan",
    bild: "bilder/16.jpg",
    ikon: "🚗",
    rubrik: "Dagsutflykt",
    text: "Vi åker på en utflykt till ett ställe ni länge velat besöka.",
    nar: "När det passar er",
    var: "",
  },
  17: { typ: "bild", bild: "bilder/17.jpg", rubrik: "", text: "" },
  18: {
    typ: "inbjudan",
    bild: "bilder/18.jpg",
    ikon: "🎬",
    rubrik: "Bio",
    text: "Vi går på bio och delar på en stor popcorn.",
    nar: "När det passar er",
    var: "",
  },
  19: { typ: "bild", bild: "bilder/19.jpg", rubrik: "", text: "" },
  20: {
    typ: "inbjudan",
    bild: "bilder/20.jpg",
    ikon: "🖼️",
    rubrik: "Museum",
    text: "Vi besöker ett museum eller en utställning ni är nyfikna på, och fikar efteråt.",
    nar: "När det passar er",
    var: "",
  },
  21: { typ: "bild", bild: "bilder/21.jpg", rubrik: "", text: "" },
  22: {
    typ: "inbjudan",
    bild: "bilder/22.jpg",
    ikon: "🧖",
    rubrik: "Spa- eller baddag",
    text: "En dag med bad, bastu och avkoppling – bara vi.",
    nar: "När det passar er",
    var: "",
  },
  23: { typ: "bild", bild: "bilder/23.jpg", rubrik: "", text: "" },
  24: {
    typ: "inbjudan",
    bild: "bilder/24.jpg",
    ikon: "🎄",
    rubrik: "Familjemiddag med mys i soffan",
    text: "God jul! Min present är en kväll med god mat och gott om tid för varandra. Tack för allt ni gör. Jag älskar er! ❤️",
    nar: "När det passar er",
    var: "",
  },
};
