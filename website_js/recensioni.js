// Dichiarazioni delle variabili globali per riferimenti agli elementi HTML
var nodolibro1;
var nodolibro2;
var nodolibro3;
var nodolibro4;
var nodolibro5;

/* La funzione gestoreLoad viene chiamata quando la finestra è completamente caricata:
  si ottengono i riferimenti agli elementi HTML con gli ID specifi
  si collega la funzione gestoreClick all'evento onclick degli elementi
  si gestiscono eventuali eccezioni e si mostra il messaggio di avviso */
function gestoreLoad() {
   try {
     var nodolibro1 = document.getElementById("libro1"); 
     var nodolibro2 = document.getElementById("libro2");
     var nodolibro3 = document.getElementById("libro3");
     var nodolibro4 = document.getElementById("libro4");
     var nodolibro5 = document.getElementById("libro5");
 
     nodolibro1.onclick = gestoreClick; 
     nodolibro2.onclick = gestoreClick;
     nodolibro3.onclick = gestoreClick;
     nodolibro4.onclick = gestoreClick;
     nodolibro5.onclick = gestoreClick;
 
   } catch (e) {
     alert("gestoreLoad " + e); 
   }
 }

 // si collega la funzione gestoreLoad all'evento di caricamento della finestra
 window.onload = gestoreLoad;
 
 
 /* La funzione gestoreClick viene chiamata quando un elemento con ID prima specificato viene cliccato:
    si ottiene l'elemento fratello all'elemento cliccato 
    si cambia la visibilità dell'elemento fratello 
    si gestiscono eventuali eccezioni e si mostra il messaggio di avviso */
 function gestoreClick() {
   try {
     var nodo = this.nextElementSibling;  
     if (nodo.style.display === "none" || nodo.style.display === "") {   
       nodo.style.display = "block";
     } else {
       nodo.style.display = "none";
     }
   } catch (e) {
     alert("gestoreClick " + e);  
   }
 }