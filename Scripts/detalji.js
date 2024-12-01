window.onload = function () {
    const glavniElement = document.querySelector("#upiti");
    const sviElementi = document.querySelectorAll("#upiti .upit");
    const btnLijevo = document.querySelector(".carousel-nav .prev");
    const btnDesno = document.querySelector(".carousel-nav .next");

    function prilagodiPrikaz() {
        const sirinaEkrana = window.innerWidth;

        if (sirinaEkrana > 800) {
           
            glavniElement.style.display = "grid";
            glavniElement.style.gridTemplateColumns = "repeat(2, 1fr)";  
            glavniElement.style.gap = "20px";
            sviElementi.forEach(element => {
                element.style.display = "block";
                glavniElement.appendChild(element);
            });
            document.querySelector(".carousel-nav").style.display = "none";
        } else if (sirinaEkrana <= 800 && sirinaEkrana >= 600) {
            
            glavniElement.style.display = "grid";
            glavniElement.style.gridTemplateColumns = "1fr";
            glavniElement.style.gap = "20px";
            sviElementi.forEach(element => {
                element.style.display = "block";
                glavniElement.appendChild(element);
            });
            document.querySelector(".carousel-nav").style.display = "none";
        } else {
           
            glavniElement.style.display = "block";
            sviElementi.forEach((element, index) => {
                element.style.display = index === 0 ? "block" : "none"; 
                glavniElement.appendChild(element);
            });
            document.querySelector(".carousel-nav").style.display = "block";
        }
    }

   
    const postaviCarousel = () => {
        let trenutnoVidljiv = 0;

        function prikaziElement(index) {
            sviElementi.forEach((element, i) => {
                element.style.display = i === index ? "block" : "none";
            });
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
    };

    const carousel = postaviCarousel();

    if (carousel) {
        btnLijevo.addEventListener("click", carousel.fnLijevo);
        btnDesno.addEventListener("click", carousel.fnDesno);
    }

    
    prilagodiPrikaz();
    window.addEventListener("resize", prilagodiPrikaz);
};
