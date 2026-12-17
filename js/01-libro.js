// Traccia 01 · Il libro preferito
// La consegna è nel README, alla voce "01 · Il libro preferito".

/*
  STEPS
  1 - Preparazione: creo l'oggetto libroPreferito con le 4 proprietà e la costante annoCorrente
  2 - Elaborazione: calcolo gli anni trascorsi sottraendo anno a annoCorrente
  3 - Output: stampo in console le frasi richieste (con punto e con quadre), la proprietà inesistente e l'oggetto intero
*/

// # Il tuo codice
const libroPreferito = {
  titolo: 'Il barone rampante',
  autore: 'Italo Calvino',
  anno: 1957,
  pagine: 288,
};

const annoCorrente = 2026;

console.log(`${libroPreferito.titolo} di ${libroPreferito.autore}, ${libroPreferito.anno}, ${libroPreferito.pagine} pagine`);

const anniTrascorsi = annoCorrente - libroPreferito.anno;
console.log(`Uscito ${anniTrascorsi} anni fa`);

console.log(`Autore: ${libroPreferito['autore']}`);

// Mi aspetto "undefined" perché la proprietà "editore" non esiste nell'oggetto
console.log(libroPreferito.editore);

console.log(libroPreferito);

