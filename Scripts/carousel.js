function postaviCarousel(glavniElement, sviElementi, indeks = 0) {
    let trenutnoVidljiv = indeks;

    function prikaziElement(index) {
        glavniElement.innerHTML = sviElementi[index].outerHTML;
    }

    return {
        fnLijevo: function () {
            trenutnoVidljiv = (trenutnoVidljiv - 1 + sviElementi.length) % sviElementi.length;
            prikaziElement(trenutnoVidljiv);
        },
        fnDesno: function () {
            trenutnoVidljiv = (trenutnoVidljiv + 1) % sviElementi.length;
            prikaziElement(trenutnoVidljiv);
        },
    };
}