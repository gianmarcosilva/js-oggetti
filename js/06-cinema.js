// Traccia 06 · I posti del cinema
// La consegna è nel README, alla voce "06 · I posti del cinema".

// # I dati: sono già pronti, non cambiarli.
// Tre file da cinque posti. La prima fila è salaCinema[0], il primo posto di una fila è.
const salaCinema = [
  ['libero', 'occupato', 'occupato', 'libero', 'libero'],
  ['occupato', 'occupato', 'libero', 'libero', 'occupato'],
  ['libero', 'libero', 'libero', 'occupato', 'occupato'],
];

/*
  STEPS
  1 - Preparazione: prenoto il terzo posto della seconda fila (salaCinema[1][2] = 'occupato') e lo stampo
  2 - Elaborazione: con due cicli for annidati scorro le file e i singoli posti per contare i posti liberi per fila e totali
  3 - Output: stampo i posti liberi al termine di ogni fila e il riepilogo totale dei posti liberi su 15
*/

// # Il tuo codice
salaCinema[1][2] = 'occupato';
console.log('Prenotato: fila 2, posto 3');

let totaleLiberi = 0;
let totalePosti = 0;

for (let i = 0; i < salaCinema.length; i++) {
  let liberiFila = 0;

  for (let j = 0; j < salaCinema[i].length; j++) {
    totalePosti++;
    if (salaCinema[i][j] === 'libero') {
      liberiFila++;
      totaleLiberi++;
    }
  }

  console.log(`Fila ${i + 1}, posti liberi: ${liberiFila}`);
}

console.log(`Totale posti liberi: ${totaleLiberi} su ${totalePosti}`);

