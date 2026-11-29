# Julkalender 🎄

En digital julkalender med 24 luckor. Varje dag i december kan en ny lucka öppnas. Öppnade luckor stannar öppna (det sparas i webbläsaren på den enhet där man öppnade dem).

## Ändra innehållet

Allt innehåll finns i **`luckor.js`**. Varje lucka har en bild, och vissa har dessutom en **inbjudan**. Instruktioner står överst i filen.

## Lägga in bilder

1. Lägg bilderna i mappen `bilder/`, med namn som `01.jpg`, `02.jpg` och så vidare (exakt samma namn som i `luckor.js`, även stora och små bokstäver).
2. Förminska gärna bilderna till ungefär 1600 px bredd så att de laddar snabbt.
3. Om en bild saknas visas en platshållare istället.

## Testa före december

Lägg till `?datum=ÅÅÅÅ-MM-DD` i slutet av adressen, till exempel:

```
https://<användarnamn>.github.io/<repo>/?datum=2026-12-24
```

I testläget sparas öppnade luckor separat, så de "riktiga" luckorna påverkas inte.

## Köra lokalt

Öppna `index.html` direkt i webbläsaren, eller kör `python3 -m http.server` och gå till http://localhost:8000.
