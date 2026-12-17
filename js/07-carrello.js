// Traccia 07 · Il carrello della spesa
// La consegna è nel README, alla voce "07 · Il carrello della spesa".

// # I dati: sono già pronti, non cambiarli.
const carrelloSpesa = [
  { nome: 'Pasta', prezzo: 1.2, quantita: 3 },
  { nome: 'Olio', prezzo: 8.9, quantita: 1 },
  { nome: 'Parmigiano', prezzo: 12.5, quantita: 1 },
  { nome: 'Caffè', prezzo: 4.3, quantita: 2 },
  { nome: 'Vino', prezzo: 11, quantita: 2 },
];

/*
  STEPS
  1 - Preparazione: inizializzo a 0 le variabili accumulatore totaleSpesa e totalePezzi
  2 - Elaborazione: scorro carrelloSpesa, calcolo il costo di ogni riga (prezzo * quantita), aggiorno i totali e stampo la riga
  3 - Output: stampo il totale in euro, il numero totale di pezzi e, con un secondo ciclo, i prodotti sopra i 10 € al pezzo
*/

// # Il tuo codice
let totaleSpesa = 0;
let totalePezzi = 0;

for (let i = 0; i < carrelloSpesa.length; i++) {
  const prodotto = carrelloSpesa[i];
  const costoRiga = prodotto.prezzo * prodotto.quantita;

  totaleSpesa += costoRiga;
  totalePezzi += prodotto.quantita;

  console.log(`${prodotto.nome} x ${prodotto.quantita}: ${costoRiga.toFixed(2)} €`);
}

console.log(`Totale: ${totaleSpesa.toFixed(2)} €`);
console.log(`Pezzi: ${totalePezzi}`);

console.log('Sopra i 10 €:');
for (let i = 0; i < carrelloSpesa.length; i++) {
  if (carrelloSpesa[i].prezzo > 10) {
    console.log(carrelloSpesa[i].nome);
  }
}
