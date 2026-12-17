// Traccia 03 · La scheda tecnica
// La consegna è nel README, alla voce "03 · La scheda tecnica".

// # I dati: sono già pronti, non cambiarli.
const lavatriceScelta = {
  marca: 'Lavapiù',
  modello: 'L800',
  capacitaKg: 8,
  giriAlMinuto: 1200,
  classeEnergetica: 'A',
};

/*
  STEPS
  1 - Preparazione: inizializzo una variabile contatore a 0 per contare le caratteristiche
  2 - Elaborazione: scorro lavatriceScelta con un ciclo for...in, leggo ogni valore con le quadre e incremento il contatore
  3 - Output: stampo ogni coppia chiave-valore dentro il ciclo e il totale delle caratteristiche alla fine
*/

// # Il tuo codice
let contatoreCaratteristiche = 0;

for (const nomeCaratteristica in lavatriceScelta) {
  console.log(`${nomeCaratteristica}: ${lavatriceScelta[nomeCaratteristica]}`);
  contatoreCaratteristiche++;
}

console.log(`Caratteristiche: ${contatoreCaratteristiche}`);

