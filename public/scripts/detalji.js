window.onload = function () {
    const glavniElement = document.querySelector("#upiti");
    const sviElementi = document.querySelectorAll("#upiti .upit");
    const btnLijevo = document.querySelector(".carousel-nav .prev");
    const btnDesno = document.querySelector(".carousel-nav .next");

    function prilagodiPrikaz() {
        const sirinaEkrana = window.innerWidth;

        if (sirinaEkrana > 800) {
            // Prikaz u dvije kolone
            glavniElement.style.display = "grid";
            glavniElement.style.gridTemplateColumns = "repeat(2, 1fr)";
            glavniElement.style.gap = "20px";
            glavniElement.innerHTML = Array.from(sviElementi).map(el => el.outerHTML).join("");
            document.querySelector(".carousel-nav").style.display = "none";
        } else if (sirinaEkrana <= 800 && sirinaEkrana >= 600) {
            // Prikaz u jednoj koloni
            glavniElement.style.display = "grid";
            glavniElement.style.gridTemplateColumns = "1fr";
            glavniElement.style.gap = "20px";
            glavniElement.innerHTML = Array.from(sviElementi).map(el => el.outerHTML).join("");
            document.querySelector(".carousel-nav").style.display = "none";
        } else {
            // Carousel prikaz
            glavniElement.style.display = "block";
            const prviElement = sviElementi[0];
            glavniElement.innerHTML = prviElement.outerHTML;
            document.querySelector(".carousel-nav").style.display = "block";
        }
    }
    const carousel = postaviCarousel(glavniElement, sviElementi);
    btnLijevo.addEventListener("click", carousel.fnLijevo);
    btnDesno.addEventListener("click", carousel.fnDesno);

    if (carousel) {
        btnLijevo.addEventListener("click", carousel.fnLijevo);
        btnDesno.addEventListener("click", carousel.fnDesno);
    }

    prilagodiPrikaz();
    window.addEventListener("resize", prilagodiPrikaz);
};