//Dichiarazioni delle variabili globali per riferimenti agli elementi HTML
var nodoNumeroAnagramma;
var nodoTestoAnagramma;
var nodoRisposta;
var nodoInizia;
var nodoInvia;
var nodoRisultato;
var numeroAnagrammi;
var numeroAnagrammaCorrente;
var risposteDate;  


/* La funzione gestoreLoad viene chiamata quando la finestra è completamente caricata:
   si ottengono i riferimenti agli elementi HTML con gli ID specificati
   si collega la funzione gestoreClickInizia e gestoreClickInvia all'evento onclick degli elementi 
   si inizializza il numero totale di anagrammi e si inizializza il nuovo anagramma 
   si gestiscono eventuali eccezioni e si mostra il messaggio di avviso */
function gestoreLoad() {
    try {
        nodoNumeroAnagramma = document.getElementById("numeroAnagramma");
        nodoTestoAnagramma = document.getElementById("testoAnagramma");
        nodoRisposta = document.getElementById("risposta");
        nodoRisultato = document.getElementById("risultato");
        nodoInizia = document.getElementById("inizia_anag");
        nodoInvia = document.getElementById("invia");

        nodoInizia.onclick = gestoreClickInizia;
        nodoInvia.onclick = gestoreClickInvia;

        numeroAnagrammi = anagrammi.length;

        nuovoAnagramma();
    } catch (e) {
        alert("gestoreLoad" + e);
    }
}

// si collega la funzione gestoreLoad all'evento di caricamento della finestra
window.onload = gestoreLoad;


// array contenente i vari anagrammi del gioco
var anagrammi = [
    { 
      titolo: "Qual è il vero titolo della saga fantasy più famosa per bambini 'treha rotryp'? ", 
      rispostaEsatta: "harry potter" 
    },
    { 
      titolo: "Qual è il vero nome del commissario siciliano più famoso di Italia 'tanna lombo'?", 
      rispostaEsatta: "montalbano" 
    },
    { 
      titolo: "Qual è il vero titolo del romanzo francese che ha anche dato il nome ad un atteggiamento psicologico 'amavamo derby'?", 
      rispostaEsatta: 
      "madame bovary" },
];


// aggiorna l'interfaccia con le informazioni relative all'anagramma corrente
function aggiornaAnagramma(i) {
    scriviMessaggio(nodoNumeroAnagramma,
        "Anagramma " + (i + 1) + " di " + numeroAnagrammi);
    var parte = anagrammi[i];
    scriviMessaggio(nodoTestoAnagramma, parte.titolo);
    resettaRisposte();
}


// resetta l'input della risposta a una stringa vuota
function resettaRisposte() {
    nodoRisposta.value = '';
}


// scrive un messaggio all'interno di un nodo HTML
function scriviMessaggio(nodo, messaggio) {
    var nodoTesto = document.createTextNode(messaggio);
    if (nodo.childNodes.length == 0) {
        nodo.appendChild(nodoTesto);
    } else {
        nodo.replaceChild(nodoTesto, nodo.firstChild);
    }
}


/* la funzione gestisce l'evento click sul bottone 'Invia' 
    si verifica la risposta dell'utente, aggiorna il punteggio e passa all'anagramma successivo
    si gestiscono eventuali eccezioni e si mostra il messaggio di avviso */
function gestoreClickInvia() {
    try {
        if (numeroAnagrammaCorrente == numeroAnagrammi) {
            return;
        }

        var rispostaUtente = nodoRisposta.value.trim().toLowerCase();
        var parteCorrente = anagrammi[numeroAnagrammaCorrente];

        risposteDate.push(rispostaUtente);  

        numeroAnagrammaCorrente++;

        if (numeroAnagrammaCorrente == numeroAnagrammi) {
            var esito = calcolaEsito();
            var s;
            if (esito == 1) {
                s = "1 risposta esatta su " + numeroAnagrammi;
            } else {
                s = esito + " risposte esatte su " + numeroAnagrammi;
            }
            scriviMessaggio(nodoRisultato, s);
        } else {
            aggiornaAnagramma(numeroAnagrammaCorrente);
        }
    } catch (e) {
        alert("gestoreClickInvia " + e);
    }
}


// calcola il numero di risposte esatte date dall'utente
function calcolaEsito() {
    var numeroRisposteEsatte = 0;
    for (var i = 0; i < anagrammi.length; i++) {
        var parte = anagrammi[i];
        if (parte.rispostaEsatta == risposteDate[i]) {
            numeroRisposteEsatte++;
        }
    }
    return numeroRisposteEsatte;
}


/* la funzione gestisce l'evento click sul bottone 'Inizia'
    avvia un nuovo gioco di anagrammi
    si gestiscono eventuali eccezioni e si mostra il messaggio di avviso */
function gestoreClickInizia() {
    try {
        nuovoAnagramma();
    } catch (e) {
        alert("gestoreClickInizia " + e);
    }
}


// la funzione inizializza una nuova partita, reimposta le variabili e aggiorna l'anagramma corrente 
function nuovoAnagramma() {
    numeroAnagrammaCorrente = 0;
    risposteDate = [];  
    aggiornaAnagramma(numeroAnagrammaCorrente);
    scriviMessaggio(nodoRisultato, "");
}
