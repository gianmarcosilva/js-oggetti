// Bonus 1 · Le zucchine dell'orto
// La consegna è nel README, alla voce "Bonus 1 · Le zucchine dell'orto".

// # I dati: sono già pronti, non cambiarli.
// peso in grammi, lunghezza in centimetri
const raccoltaZucchine = [
  { varieta: 'Romanesca', peso: 210, lunghezza: 18 },
  { varieta: 'Nera di Milano', peso: 180, lunghezza: 16 },
  { varieta: 'Tonda di Piacenza', peso: 250, lunghezza: 10 },
  { varieta: 'Genovese', peso: 150, lunghezza: 14 },
  { varieta: 'Romanesca', peso: 230, lunghezza: 20 },
  { varieta: 'Trombetta', peso: 300, lunghezza: 35 },
  { varieta: 'Tonda di Nizza', peso: 120, lunghezza: 8 },
  { varieta: 'Genovese', peso: 160, lunghezza: 15 },
  { varieta: 'Nera di Milano', peso: 190, lunghezza: 17 },
  { varieta: 'Bianca di Trieste', peso: 140, lunghezza: 12 },
];

/*
  STEPS
  1 - Preparazione: inizializzo a 0 i contatori pesoTotale, pesoCorte (< 15 cm) e pesoLunghe (>= 15 cm)
  2 - Elaborazione: scorro raccoltaZucchine con un ciclo for, sommo ogni peso al totale e lo divido nei due gruppi in base alla lunghezza
  3 - Output: stampo in console il peso totale del raccolto e il peso separato dei due gruppi di zucchine
*/

// # Il tuo codice
let pesoTotale = 0;
let pesoCorte = 0;
let pesoLunghe = 0;

for (let i = 0; i < raccoltaZucchine.length; i++) {
  const zucchina = raccoltaZucchine[i];
  pesoTotale += zucchina.peso;

  if (zucchina.lunghezza < 15) {
    pesoCorte += zucchina.peso;
  } else {
    pesoLunghe += zucchina.peso;
  }
}

console.log(`Peso totale: ${pesoTotale} g`);
console.log(`Peso zucchine corte (< 15 cm): ${pesoCorte} g`);
console.log(`Peso zucchine lunghe (>= 15 cm): ${pesoLunghe} g`);

