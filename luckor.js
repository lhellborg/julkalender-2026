/*
 * ============================================================
 *  HÄR ÄNDRAR DU INNEHÅLLET I LUCKORNA
 * ============================================================
 *
 *  Varje lucka är antingen en BILD eller en INBJUDAN.
 *
 *  BILD:
 *    { typ: "bild", bild: "bilder/01.jpg", rubrik: "...", text: "..." }
 *    -> Lägg bildfilen i mappen "bilder" med samma namn.
 *       Tips: förminska bilderna till ca 1600 px bredd så laddar de snabbt.
 *
 *  INBJUDAN:
 *    { typ: "inbjudan", ikon: "☕", rubrik: "...", text: "...",
 *      nar: "...", var: "..." }
 *    -> "nar" och "var" kan lämnas tomma ("") om du inte vill visa dem.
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
  1: {
    typ: "bild",
    bild: "bilder/01.jpg",
    rubrik: "Nu börjar nedräkningen!",
    text: "En lucka om dagen fram till julafton. Vissa luckor har en bild, andra har en inbjudan.",
  },
  2: {
    typ: "inbjudan",
    ikon: "🌲",
    rubrik: "Skogspromenad med termos",
    text: "Vi tar en promenad i skogen med varm choklad och lussebullar i ryggsäcken.",
    nar: "En helg i december – vi bestämmer dag tillsammans",
    var: "Ni väljer skog!",
  },
  3: {
    typ: "bild",
    bild: "bilder/03.jpg",
    rubrik: "Minns ni den här?",
    text: "",
  },
  4: {
    typ: "inbjudan",
    ikon: "☕",
    rubrik: "Fika på stan",
    text: "Jag bjuder på fika på ett mysigt kafé. Ni väljer bakelse!",
    nar: "",
    var: "",
  },
  5: {
    typ: "bild",
    bild: "bilder/05.jpg",
    rubrik: "",
    text: "",
  },
  6: {
    typ: "inbjudan",
    ikon: "🍪",
    rubrik: "Pepparkaksbak",
    text: "Vi bakar och dekorerar pepparkakor tillsammans. Jag tar med degen!",
    nar: "",
    var: "",
  },
  7: { typ: "bild", bild: "bilder/07.jpg", rubrik: "", text: "" },
  8: {
    typ: "inbjudan",
    ikon: "🍽️",
    rubrik: "Middag hos mig",
    text: "Ni är bjudna på middag. Jag lagar mat, ni behöver bara komma.",
    nar: "",
    var: "",
  },
  9: { typ: "bild", bild: "bilder/09.jpg", rubrik: "", text: "" },
  10: {
    typ: "inbjudan",
    ikon: "🎲",
    rubrik: "Spelkväll",
    text: "Vi spelar sällskapsspel och äter godis. Förlorarna diskar!",
    nar: "",
    var: "",
  },
  11: { typ: "bild", bild: "bilder/11.jpg", rubrik: "", text: "" },
  12: { typ: "bild", bild: "bilder/12.jpg", rubrik: "", text: "" },
  13: {
    typ: "inbjudan",
    ikon: "🕯️",
    rubrik: "Lucia",
    text: "Vi går på luciakonsert tillsammans och tar glögg efteråt.",
    nar: "13 december",
    var: "",
  },
  14: { typ: "bild", bild: "bilder/14.jpg", rubrik: "", text: "" },
  15: {
    typ: "inbjudan",
    ikon: "🎄",
    rubrik: "Julmarknad",
    text: "Vi åker till en julmarknad och letar julklappar och godsaker.",
    nar: "",
    var: "",
  },
  16: { typ: "bild", bild: "bilder/16.jpg", rubrik: "", text: "" },
  17: {
    typ: "inbjudan",
    ikon: "🎬",
    rubrik: "Bio eller filmkväll",
    text: "Vi ser en film – på bio eller i soffan med popcorn. Ni väljer!",
    nar: "",
    var: "",
  },
  18: { typ: "bild", bild: "bilder/18.jpg", rubrik: "", text: "" },
  19: { typ: "bild", bild: "bilder/19.jpg", rubrik: "", text: "" },
  20: {
    typ: "inbjudan",
    ikon: "🍬",
    rubrik: "Godiskokning",
    text: "Vi gör knäck, ischoklad och kola till julbordet.",
    nar: "",
    var: "",
  },
  21: { typ: "bild", bild: "bilder/21.jpg", rubrik: "", text: "" },
  22: { typ: "bild", bild: "bilder/22.jpg", rubrik: "", text: "" },
  23: {
    typ: "inbjudan",
    ikon: "❄️",
    rubrik: "Vinterutflykt i januari",
    text: "Något att se fram emot efter jul: en dagsutflykt tillsammans i vinter.",
    nar: "I januari",
    var: "",
  },
  24: {
    typ: "bild",
    bild: "bilder/24.jpg",
    rubrik: "God jul!",
    text: "Tack för allt ni gör för oss. Vi älskar er! ❤️",
  },
};
