// Traccia 04 · Il meteo a scelta
// La consegna è nel README, alla voce "04 · Il meteo a scelta".

// # I dati: sono già pronti, non cambiarli.
const meteoMilano = {
  temperatura: '12 °C',
  vento: '8 km/h',
  umidita: '70%',
  cielo: 'nuvoloso',
};

/*
  STEPS
  1 - Preparazione: seleziono dal DOM la select, il pulsante Mostra e il paragrafo del risultato
  2 - Evento: aggiungo un ascoltatore di click al pulsante che legge il value scelto nella select
  3 - Output: recupero il dato da meteoMilano con le quadre e stampo il risultato (oppure "dato non disponibile" se undefined)
*/

// # Il tuo codice
const selectMeteo = document.querySelector('select');
const bottoneMostra = document.querySelector('button');
const paragrafoRisultato = document.querySelector('p');

bottoneMostra.addEventListener('click', function () {
  const chiaveScelta = selectMeteo.value;
  const valoreDato = meteoMilano[chiaveScelta];

  if (valoreDato === undefined) {
    paragrafoRisultato.innerText = `${chiaveScelta}: dato non disponibile`;
  } else {
    paragrafoRisultato.innerText = `${chiaveScelta}: ${valoreDato}`;
  }
});
