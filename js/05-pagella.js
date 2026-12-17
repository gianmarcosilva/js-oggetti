// Traccia 05 · La pagella
// La consegna è nel README, alla voce "05 · La pagella".

// # I dati: sono già pronti, non cambiarli.
const studentePagella = {
  nome: 'Marco',
  cognome: 'Bianchi',
  classe: '3B',
  voti: [7, 8, 6, 9, 7.5],
};

/*
  STEPS
  1 - Preparazione: stampo intestazione e numero di voti, poi inizializzo sommaVoti a 0 e votoMassimo al primo voto
  2 - Elaborazione: scorro l'array studentePagella.voti con un ciclo for per sommare i voti e aggiornare il voto più alto
  3 - Output: calcolo la media dividendo la somma per la lunghezza dell'array e stampo media (con 2 decimali) e voto massimo
*/

// # Il tuo codice
console.log(`${studentePagella.nome} ${studentePagella.cognome} (${studentePagella.classe})`);
console.log(`Voti: ${studentePagella.voti.length}`);

let sommaVoti = 0;
let votoMassimo = studentePagella.voti[0];

for (let i = 0; i < studentePagella.voti.length; i++) {
  const votoCorrente = studentePagella.voti[i];
  sommaVoti += votoCorrente;

  if (votoCorrente > votoMassimo) {
    votoMassimo = votoCorrente;
  }
}

const mediaVoti = sommaVoti / studentePagella.voti.length;

console.log(`Media: ${mediaVoti.toFixed(2)}`);
console.log(`Voto più alto: ${votoMassimo}`);
