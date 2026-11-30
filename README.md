# Portfolio

gurkvatten.github.io

## Skriv ett blogginlägg

1. Skapa en Markdown-fil i `blog/posts/sv/`, till exempel `2026-11-30-min-forsta-utvecklingslogg.md`. Datumet visas i bloggen. Du kan ange enbart månad som `2026-11` om dagen är okänd.
2. Börja filen med `# Inläggets titel`, en tom rad och ett första stycke. Första stycket visas också i listan. Fortsätt med Markdown som vanligt.
3. Lägg en eventuell engelsk version i `blog/posts/en/` med samma filnamn. Båda språkversionerna av bloggen visar originalet om en översättning saknas.
4. Kör `npm run dev` för att se inlägget lokalt. `npm run build` skapar arkivet och separata sidor för inläggen. GitHub Pages publicerar bygget när du pushar till `main`.

Startsidan visar de tre senaste inläggen. Arkivet finns på `/blogg/` och länken till inlägget bygger på filnamnet utan datum, till exempel `/blogg/min-forsta-utvecklingslogg/`.
