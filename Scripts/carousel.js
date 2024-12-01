function postaviCarousel(glavniElement, sviElementi, indeks = 0) {
    
    if (!glavniElement || sviElementi.length === 0 || indeks<0 || indeks>=sviElementi.length) {
        return null;  
    }
    
    console.log("Broj elemenata:", indeks);  
    
    function prikaziElement() {
        glavniElement.innerHTML = sviElementi[indeks].innerHTML;
        console.log("Trenutni indeks (Lijevo):", sviElementi[indeks].innerHTML); 
    }

   
    function fnLijevo() {
        indeks = (indeks - 1 + sviElementi.length) % sviElementi.length;
        console.log("Trenutni indeks (Lijevo):", indeks);  
        prikaziElement(); 
    }

    
    function fnDesno() {
        indeks = (indeks + 1) % sviElementi.length;
        console.log("Trenutni indeks (Desno):", indeks);  
        prikaziElement();  
    }

   
    prikaziElement();

   
    return {
        fnLijevo,
        fnDesno
    };
}
