// Dichiarazioni delle variabili globali per riferimenti agli elementi HTML
var nodoNumeroDomanda;
var nodoTestoDomanda;
var nodoRisposta0;
var nodoTestoRisposta0;
var nodoRisposta1;
var nodoTestoRisposta1;
var nodoRisposta2;
var nodoTestoRisposta2;
var nodoAvanti;
var nodoRisultato;
var nodoInizia;
var numeroDomande;
var numeroDomandaCorrente;
var risposteDate;

/* La funzione gestoreLoad viene chiamata quando la finestra è completamente caricata:
   si ottengono i riferimenti agli elementi HTML con gli ID specificati
   si collega la funzione gestoreClickAvanti e gestoreClickInizia all'evento onclick degli elementi
   si inizializza il numero totale di domande e si inizializza il nuovo quiz
   si gestiscono eventuali eccezioni e si mostra il messaggio di avviso */
function gestoreLoad () {
   try {
      nodoNumeroDomanda = document.getElementById("numeroDomanda"); 
      nodoTestoDomanda = document.getElementById("testoDomanda");
      nodoRisposta0 = document.getElementById("risposta0");
      nodoTestoRisposta0 = document.getElementById("testoRisposta0");
      nodoRisposta1 = document.getElementById("risposta1");
      nodoTestoRisposta1 = document.getElementById("testoRisposta1");
      nodoRisposta2 = document.getElementById("risposta2");
      nodoTestoRisposta2 = document.getElementById("testoRisposta2");
      nodoAvanti = document.getElementById("avanti");
      nodoRisultato = document.getElementById("risultato");
      nodoInizia = document.getElementById("inizia");
      
      nodoAvanti.onclick = gestoreClickAvanti;
      nodoInizia.onclick = gestoreClickInizia;
      
      numeroDomande = quiz.length; 
     
      nuovoQuiz(); 
   } catch ( e ) {
      alert("gestoreLoad " + e); 
   }
}

// si collega la funzione gestoreLoad all'evento di caricamento della finestra
window.onload = gestoreLoad;


/* funzione per inizializzare un nuovo quiz: 
   aggiorna l'interfaccia con la domanda corrente, azzera il messagio di risultato e azzera le risposte date */
function nuovoQuiz () {
    numeroDomandaCorrente = 0;
    aggiornaDomanda(numeroDomandaCorrente);
    scriviMessaggio(nodoRisultato, "");
    risposteDate = [];
 }


/* funzione per aggiornare l'interfaccia con la domanda corrente:
   aggiorna il numero della domanda corrente
   ottiene la parte del quiz relativa alla domanda corrente
   aggiorna il testo della domanda e delle risposte
   azzera la selezione delle risposte  */
 function aggiornaDomanda (i) {
    scriviMessaggio(nodoNumeroDomanda,
                    "Domanda " + (i + 1) + " di " + numeroDomande);
    var parte = quiz[i];
    scriviMessaggio(nodoTestoDomanda, parte.domanda)
    scriviMessaggio(nodoTestoRisposta0, parte.risposte[0]);
    scriviMessaggio(nodoTestoRisposta1, parte.risposte[1]);
    scriviMessaggio(nodoTestoRisposta2, parte.risposte[2]);
    nodoRisposta0.checked = false;
    nodoRisposta1.checked = false;
    nodoRisposta2.checked = false;
 }
 
 
 // array contenente le domande del quiz 
 var quiz = [
 { 
 domanda : "Chi ha scritto 'Il Conte di Montecristo'?", risposte : [
               "Alexandre Dumas",
               "William Shakespeare",
               "William Faulkner"
               ],
rispostaEsatta : 0
},
{  
domanda : "Tutti lo conoscono come Italo Svevo, ma il suo vero nome è:", risposte : [
            "Lorenzo Da Ponte",
            "Alberto Arbasino",
            "Ettore Schmitz"
           ],
rispostaEsatta : 2
},
{  
domanda : "Nel Canto V dell'Inferno, chi incontra Dante Alighieri?", risposte : [
            "Il Conte Ugolino",
            "Beatrice",
            "Paolo e Francesca"
           ],
rispostaEsatta : 2
},
{  
domanda : "Come muore Anna Karenina?", risposte : [
            "Si getta sotto un treno",
            "Avvelenata",
            "La uccide il marito"
           ],
rispostaEsatta : 0
} ];


/* funzione per scrivere un messaggio in un nodo HTML */
function scriviMessaggio (nodo, messaggio) {
    var nodoTesto = document.createTextNode(messaggio);
    if (nodo.childNodes.length == 0) {
       nodo.appendChild(nodoTesto);
    } else {
       nodo.replaceChild(nodoTesto, nodo.firstChild);
    }
 }


/* funzione chiamata quando l'utente clicca sul bottone 'Avanti':
   verifica se tutte le domande sono state risposte 
   assegna la risposta data alla domanda corrente 
   passa alla domanda successiva 
   se tutte le domande sono state risposte calcola e visualizza l'esito
   altrimenti aggiorna l'interfaccia con la domanda successiva
   gestisce eventuali errori e mostra un messaggio di avviso*/
 function gestoreClickAvanti () {
    try {
       if (numeroDomandaCorrente == numeroDomande) {
          return;
       }
       if (nodoRisposta0.checked) {
          risposteDate[numeroDomandaCorrente] = 0;
       } else if (nodoRisposta1.checked) {
          risposteDate[numeroDomandaCorrente] = 1;
       } else if (nodoRisposta2.checked) {
          risposteDate[numeroDomandaCorrente] = 2;
       } else {
 return; }
       numeroDomandaCorrente++;
       if (numeroDomandaCorrente == numeroDomande) {
          var esito = calcolaEsito();
          var s;
          if (esito == 1) {
             s = "1 risposta esatta su " + numeroDomande;
          } else {
             s = esito + " risposte esatte su " + numeroDomande;
          }
          scriviMessaggio(nodoRisultato, s);
       } else {
          aggiornaDomanda(numeroDomandaCorrente);
       }
    } catch ( e ) {
       alert("gestoreClickAvanti " + e);
 } }
 

 // funzione per calcolare il numero di risposte esatte 
 function calcolaEsito () {
    var numeroRisposteEsatte = 0;
    for (var i = 0; i < quiz.length; i++) {
       var parte = quiz[i];
       if (parte.rispostaEsatta == risposteDate[i]) {
          numeroRisposteEsatte++;
       }
 }
    return numeroRisposteEsatte;
 }


/* funzione chiamata quando l'utente clicca sul bottone 'Inizia':
   inizializza un nuovo quiz
   gestisce eventuali eccezioni e mostra un messaggio di avviso */
 function gestoreClickInizia () {
    try {
       nuovoQuiz();
    } catch ( e ) {
       alert("gestoreClickInizia " + e);
    }
 }