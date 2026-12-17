// Traccia 02 · Il profilo che cambia
// La consegna è nel README, alla voce "02 · Il profilo che cambia".

// # I dati: sono già pronti, non cambiarli.
const profiloUtente = {
  nome: 'Giulia',
  citta: 'Torino',
  telefono: '333 1234567',
  annoIscrizione: 2024,
};

/*
  STEPS
  1 - Preparazione: leggo i dati iniziali da profiloUtente e stampo la prima frase in console
  2 - Elaborazione: aggiorno la proprietà citta, aggiungo email ed elimino telefono con delete
  3 - Output: stampo in console la nuova frase, il valore di telefono (undefined) e l'oggetto aggiornato
*/

// # Il tuo codice
console.log(`${profiloUtente.nome} vive a ${profiloUtente.citta}, telefono ${profiloUtente.telefono}`);

profiloUtente.citta = 'Bologna';
profiloUtente.email = 'giulia@esempio.it';
delete profiloUtente.telefono;

console.log(`${profiloUtente.nome} vive a ${profiloUtente.citta}, email ${profiloUtente.email}`);
console.log(profiloUtente.telefono);
console.log(profiloUtente);
