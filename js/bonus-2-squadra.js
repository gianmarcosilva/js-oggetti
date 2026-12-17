// Bonus 2 · La squadra di calcetto
// La consegna è nel README, alla voce "Bonus 2 · La squadra di calcetto".

// # I dati: sono già pronti, non cambiarli.
const squadraCalcetto = {
  nome: 'I Fulmini',
  citta: 'Bari',
  allenatore: { nome: 'Sara', cognome: 'Greco', anniEsperienza: 6 },
  giocatori: [
    { nome: 'Rossi', numero: 1, ruolo: 'portiere' },
    { nome: 'Esposito', numero: 4, ruolo: 'difensore' },
    { nome: 'Ferri', numero: 7, ruolo: 'attaccante' },
    { nome: 'Conti', numero: 8, ruolo: 'centrocampista' },
    { nome: 'Galli', numero: 10, ruolo: 'attaccante' },
  ],
};
/*
STEPS
  1 - Preparazione: leggo le proprietà principali di squadraCalcetto e dell'oggetto annidato allenatore
  2 - Elaborazione: scorro l'array squadraCalcetto.giocatori per leggere numero, nome e ruolo di ciascun giocatore
  3 - Output: stampo in console nome squadra, dati dell'allenatore, rosa completa e l'elenco filtrato per ruolo
*/

// # Il tuo codice
console.log(`${squadraCalcetto.nome} (${squadraCalcetto.citta})`);
console.log(`Allenatore: ${squadraCalcetto.allenatore.nome} ${squadraCalcetto.allenatore.cognome} (${squadraCalcetto.allenatore.anniEsperienza} anni di esperienza)`);

console.log('Rosa giocatori:');
for (let i = 0; i < squadraCalcetto.giocatori.length; i++) {
  const giocatore = squadraCalcetto.giocatori[i];
  console.log(`#${giocatore.numero} - ${giocatore.nome} (${giocatore.ruolo})`);
}

console.log('Attaccanti:');
for (let i = 0; i < squadraCalcetto.giocatori.length; i++) {
  const giocatore = squadraCalcetto.giocatori[i];
  if (giocatore.ruolo === 'attaccante') {
    console.log(giocatore.nome);
  }
}