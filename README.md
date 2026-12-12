# Web de Física i Química

## Estructura

- `index.html`: pàgina principal amb el catàleg de fitxes.
- `css/styles.css`: estil general de la web.
- `css/solucions.css`: estils específics de les pàgines de solucions.
- `js/script.js`: cerca, filtres i controls dels solucionaris.
- `solucions/`: una pàgina HTML independent per a cada solucionari.
- `pdf/`: carpeta on has de posar els PDF de les fitxes.

## Afegir una fitxa nova

1. Copia un PDF a la carpeta `pdf/`.
2. Obre `index.html` i duplica un bloc `<article class="resource-card">`.
3. Canvia el títol, la descripció, el tema i el nom de fitxer del PDF.
4. Si ja tens el solucionari, crea una pàgina HTML dins de `solucions/` i canvia el botó de solucions perquè hi apunti.
5. Si encara no tens solucionari, deixa el text `Solucions pendents`.

Els noms dels PDF que apareixen a la pàgina principal són exemples de rutes: substitueix-los pels teus fitxers reals. Ara mateix només s'ha inclòs el solucionari adjunt d'Activitats 32–46; no s'ha proporcionat el PDF de la fitxa.

## Publicar la web

Pots obrir `index.html` directament al navegador o publicar tota la carpeta a Netlify. Mantén l'estructura de carpetes perquè els enllaços relatius continuïn funcionant.
