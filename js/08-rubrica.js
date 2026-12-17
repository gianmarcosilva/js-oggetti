// Traccia 08 · La rubrica
// La consegna è nel README, alla voce "08 · La rubrica".

// # I dati: sono già pronti, non cambiarli.
const rubricaContatti = [
  { nome: 'Anna', telefono: '333 1111111', email: 'anna@esempio.it' },
  { nome: 'Bruno', telefono: '347 2222222', email: 'bruno@esempio.it' },
  { nome: 'Carla', telefono: '320 3333333', email: 'carla@esempio.it' },
  { nome: 'Davide', telefono: '339 4444444' },
];

/*
  STEPS
  1 - Preparazione: seleziono dal DOM l'input del nome, il pulsante Cerca e il paragrafo per il risultato
  2 - Evento: al click sul pulsante leggo il testo inserito e cerco una corrispondenza nell'array rubricaContatti
  3 - Output: mostro in pagina i dati del contatto trovato (gestendo l'assenza dell'email) oppure "Contatto non trovato"
*/

// # Il tuo codice
const inputNome = document.querySelector('input');
const bottoneCerca = document.querySelector('button');
const risultato = document.querySelector('p');

bottoneCerca.addEventListener('click', function () {
  const nomeCercato = inputNome.value.trim().toLowerCase();
  let contattoTrovato = null;

  for (let i = 0; i < rubricaContatti.length; i++) {
    if (rubricaContatti[i].nome.toLowerCase() === nomeCercato) {
      contattoTrovato = rubricaContatti[i];
      break;
    }
  }

  if (contattoTrovato) {
    let testo = `${contattoTrovato.nome} — Tel: ${contattoTrovato.telefono}`;
    if (contattoTrovato.email) {
      testo += ` — Email: ${contattoTrovato.email}`;
    } else {
      testo += ` — Email: non disponibile`;
    }
    risultato.innerText = testo;
  } else {
    risultato.innerText = 'Contatto non trovato';
  }
});
