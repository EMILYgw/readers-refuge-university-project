// Dichiarazioni delle variabili globali per riferimenti agli elementi HTML
var nodoAreaPuzzle;
var nodoAreaTessere;
var nodoTessera1;
var nodoTessera2;
var nodoTessera3;
var nodoTessera4;
var nodoTessera5;
var nodoTessera6;
var nodoTessera7;
var nodoTessera8;
var nodoTessera9;
var nodo1;
var nodo2;
var nodo3;
var nodo4;
var nodo5;
var nodo6;
var nodo7;
var nodo8;
var nodo9;
var nodoImmagine1;
var nodoImmagine2;
var nodoImmagine3;
var nodoImmagine4;
var nodoImmagine5;
var nodoImmagine6;
var nodoImmagine7;
var nodoImmagine8;
var nodoImmagine9;
var nodoFoto
var nodoNuovaPartita;
var nodoNumeroMosse;
var mossetotali;


/* La funzione gestoreLoad viene chiamata quando la finestra è completamente caricata:
   si ottengono i riferimenti agli elementi HTML con gli ID specificati
   si collegano le funzioni gli eventi drag, drop e clic degli elementi
   si nasconde il bottone 'Nuova Partita' all'inizio
   si inizializza il conteggio delle mosse
   si carica la configurazione iniziale del puzzle
   si gestiscono eventuali eccezioni e si mostra il messaggio di avviso */
function gestoreLoad () {
    try {
        nodoAreaPuzzle = document.getElementById("AreaPuzzle");
		nodoAreaTessere = document.getElementById("AreaTessere");
		nodoTessera1 = document.getElementById("Tessera1");
		nodoTessera2 = document.getElementById("Tessera2");
		nodoTessera3 = document.getElementById("Tessera3");
		nodoTessera4 = document.getElementById("Tessera4");
		nodoTessera5 = document.getElementById("Tessera5");
		nodoTessera6 = document.getElementById("Tessera6");
		nodoTessera7 = document.getElementById("Tessera7");
		nodoTessera8 = document.getElementById("Tessera8");
		nodoTessera9 = document.getElementById("Tessera9");
		nodo1 = document.getElementById("1");
		nodo2 = document.getElementById("2");
		nodo3 = document.getElementById("3");
		nodo4 = document.getElementById("4");
		nodo5 = document.getElementById("5");
		nodo6 = document.getElementById("6");
		nodo7 = document.getElementById("7");
		nodo8 = document.getElementById("8");
		nodo9 = document.getElementById("9");
		nodoImmagine1 = document.getElementById("Immagine1");
		nodoImmagine2 = document.getElementById("Immagine2");
		nodoImmagine3 = document.getElementById("Immagine3");
		nodoImmagine4 = document.getElementById("Immagine4");
		nodoImmagine5 = document.getElementById("Immagine5");
		nodoImmagine6 = document.getElementById("Immagine6");
		nodoImmagine7 = document.getElementById("Immagine7");
		nodoImmagine8 = document.getElementById("Immagine8");
		nodoImmagine9 = document.getElementById("Immagine9");
    	nodoFoto = document.getElementById("Foto");
    	nodoNuovaPartita = document.getElementById("NuovaPartita");
		nodoNumeroMosse = document.getElementById("Mosse");
		nodoNuovaPartita.onclick = IniziaNuovaPartita;
        nodoAreaPuzzle.ondrop = gestoreDrop;
		nodoAreaPuzzle.ondragover = gestoreDragOver;
		nodoAreaTessere.ondrop = gestoreDrop;
		nodoAreaTessere.ondragover = gestoreDragOver;
        nodoImmagine1.ondragstart = gestoreDragStart;
		nodoImmagine2.ondragstart = gestoreDragStart;
		nodoImmagine3.ondragstart = gestoreDragStart;
		nodoImmagine4.ondragstart = gestoreDragStart;
		nodoImmagine5.ondragstart = gestoreDragStart;
		nodoImmagine6.ondragstart = gestoreDragStart;
		nodoImmagine7.ondragstart = gestoreDragStart;
		nodoImmagine8.ondragstart = gestoreDragStart;
		nodoImmagine9.ondragstart = gestoreDragStart;
		nodoImmagine1.ondragend = gestoreDragEnd;
		nodoImmagine2.ondragend = gestoreDragEnd;
		nodoImmagine3.ondragend = gestoreDragEnd;
		nodoImmagine4.ondragend = gestoreDragEnd;
		nodoImmagine5.ondragend = gestoreDragEnd;
		nodoImmagine6.ondragend = gestoreDragEnd;
		nodoImmagine7.ondragend = gestoreDragEnd;
		nodoImmagine8.ondragend = gestoreDragEnd;
		nodoImmagine9.ondragend = gestoreDragEnd;
        nodoNuovaPartita.style.display = "none";
		mossetotali = 0;
        gestoreFoto ();
	
	} catch (e) {
		alert ("gestoreLoad " + e);
	}
}

// si collega la funzione gestoreLoad all'evento di caricamento della finestra
window.onload = gestoreLoad;


/* funzione per visualizzare il messagio finale con il numero di mosse
	si gestiscono eventuali eccezioni e si mostra un messaggio di avviso */
function contaMosse() { 
	try {	
			rimuoviScritta();
			var nodoMosse = document.createElement("p");
			var textnode = document.createTextNode("Complimenti! Hai completato il puzzle in " + mossetotali + " mosse!");
			nodoMosse.appendChild(textnode);
			document.getElementById("Mosse").appendChild(nodoMosse);
			
		} catch (e) {
			alert("contaMosse " + e);
		}
}


// funzione per rimuovere la scritta 
function rimuoviScritta() {
	while (nodoNumeroMosse.childNodes.length > 0) {      
			nodoNumeroMosse.removeChild(nodoNumeroMosse.firstChild);	
	}
}


// Funzione per rimuovere i figli di un nodo e riaggiungere le immagini delle tessere
function rimuoviFigli(nodo) {
	while (nodo.childNodes.length > 0) {      
			nodo.removeChild(nodo.firstChild);   
	}
		nodoTessera1.appendChild(nodoImmagine1);
		nodoTessera2.appendChild(nodoImmagine2);
		nodoTessera3.appendChild(nodoImmagine3);
		nodoTessera4.appendChild(nodoImmagine4);
		nodoTessera5.appendChild(nodoImmagine5);
		nodoTessera6.appendChild(nodoImmagine6);
		nodoTessera7.appendChild(nodoImmagine7);
		nodoTessera8.appendChild(nodoImmagine8);
		nodoTessera9.appendChild(nodoImmagine9);
}


// Il codice per le tre funzioni gestoreDragStart, gestoreDragOver e gestoreDrop sono state prese dal libro pp.161-162
function gestoreDragStart (evento) {  
	try {
	   evento.dataTransfer.setData("text", this.id);
	} catch ( e ) {
	   alert("gestoreDragStart " + e);
	}
 }


function gestoreDragEnd(evento) {		
	evento.dataTransfer.clearData("Data");	
}

function gestoreDragOver (evento) {
	try {
	   evento.preventDefault();
	} catch ( e ) {
	   alert("gestoreDragOver " + e);
	}
 }

function gestoreDrop(evento) {
	try {
		evento.preventDefault();
    	var data = evento.dataTransfer.getData("Text");
    	evento.target.appendChild(document.getElementById(data));
    	mossetotali += 1;
	} catch ( e ) {
		alert("gestoreDrop" + e)
        
	} gestoreComponiPuzzle();
}

	
/* funzione per impostare le immagini iniziali per le tessere del puzzle
	si gestiscono eventuali eccezioni e si mostra un messaggio di avviso */
function gestoreFoto () {
	try {
			document.getElementById("Immagine1").src = "tessera7.jpg";
			document.getElementById("Immagine2").src = "tessera5.jpg";
			document.getElementById("Immagine3").src = "tessera1.jpg";
			document.getElementById("Immagine4").src = "tessera3.jpg";
			document.getElementById("Immagine5").src = "tessera6.jpg";
			document.getElementById("Immagine6").src = "tessera9.jpg";
			document.getElementById("Immagine7").src = "tessera8.jpg";
			document.getElementById("Immagine8").src = "tessera2.jpg";
			document.getElementById("Immagine9").src = "tessera4.jpg";
			
		} catch (e) {
		alert ("gestoreFoto " + e )
		}
}
	

/* funzione per verificare se il puzzle è stato completato:
	si verifica se tutte le tessere sono posizionate correttamente 
	visualizza un messaggio e un numero di mosse se il puzzle è stato completato correttamente
	si gestiscono eventuali eccezioni e si mostra un messaggio di avviso */
function gestoreComponiPuzzle () {   
    try {
            
        if ((nodo1.firstChild == null) || (nodo2.firstChild == null) || (nodo3.firstChild == null) ||
            (nodo4.firstChild == null) || (nodo5.firstChild == null) || (nodo6.firstChild == null) ||
            (nodo7.firstChild == null) || (nodo8.firstChild == null) || (nodo9.firstChild == null))
                {
                    return false;
                }
                
        if (nodo1.firstChild.getAttribute("src") == nodoImmagine3.getAttribute("src") &&
            nodo2.firstChild.getAttribute("src") == nodoImmagine8.getAttribute("src") &&
            nodo3.firstChild.getAttribute("src") == nodoImmagine4.getAttribute("src") &&
            nodo4.firstChild.getAttribute("src") == nodoImmagine9.getAttribute("src") &&
            nodo5.firstChild.getAttribute("src") == nodoImmagine2.getAttribute("src") &&
            nodo6.firstChild.getAttribute("src") == nodoImmagine5.getAttribute("src") &&				
            nodo7.firstChild.getAttribute("src") == nodoImmagine1.getAttribute("src") &&
            nodo8.firstChild.getAttribute("src") == nodoImmagine7.getAttribute("src") &&
            nodo9.firstChild.getAttribute("src") == nodoImmagine6.getAttribute("src"))
                {	
                    nodoNuovaPartita.style.display = "";
                    contaMosse();
                }
        
        } catch ( e ) {     
        alert ("gestoreComponiPuzzle " + e);   
        }
}   


// rimuove la scritta del numero di mosse e carica nuovamente la configurazione iniziale del puzzle per iniziare una nuova partita
function IniziaNuovaPartita() {
    rimuoviScritta();
    gestoreLoad();
    var spaziPuzzle = nodoAreaPuzzle.getElementsByTagName("div");
        for (var i = 0; i < spaziPuzzle.length; i++) {
        rimuoviFigli(spaziPuzzle[i]);
        }
}





