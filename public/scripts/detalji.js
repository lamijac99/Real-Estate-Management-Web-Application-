document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const nekretninaId = parseInt(urlParams.get('id'));

    if (!nekretninaId) {
        alert("Nema ID nekretnine u URL-u.");
        return;
    }

    let currentPage = 0;
    let totalUpiti = 0;
    let allUpitiLoaded = false;
    let upitiArray = [];  // Varijabla koja pohranjuje sve upite

    // Pozivanje API-ja za dobavljanje detalja o nekretnini
    fetch(`/nekretnina/${nekretninaId}`)
        .then(response => response.json())
        .then(data => {
            // Popunjavanje detalja o nekretnini
            document.getElementById('slika-nekretnine').src = `../Resources/${data.id}.jpg`;
            document.getElementById('naziv-nekretnine').innerHTML = `<strong>Naziv:</strong> ${data.naziv}`;
            document.getElementById('kvadratura-nekretnine').innerHTML = `<strong>Kvadratura:</strong> ${data.kvadratura} m²`;
            document.getElementById('cijena-nekretnine').innerHTML = `<strong>Cijena:</strong> ${data.cijena} KM`;
            document.getElementById('tip-grijanja').innerHTML = `<strong>Tip grijanja:</strong> ${data.tip_grijanja}`;
            document.getElementById('lokacija-nekretnine').innerHTML = `<strong>Lokacija:</strong> ${data.lokacija}`;
            document.getElementById('godina-izgradnje').innerHTML = `<strong>Godina izgradnje:</strong> ${data.godina_izgradnje}`;
            document.getElementById('datum-objave').innerHTML = `<strong>Datum objave oglasa:</strong> ${data.datum_objave}`;
            document.getElementById('opis-nekretnine').innerHTML = `<strong>Opis:</strong> ${data.opis}`;

            const upitiCarousel = document.getElementById('upiti-carousel');
            if (data.upiti && data.upiti.length > 0) {
                totalUpiti = data.upiti.length;
                // Pohranjujemo sve upite u varijablu
                upitiArray = data.upiti;
                // Učitaj prvih 3 upita
                loadUpiti(0, 3);
            } else {
                upitiCarousel.innerHTML = "<p>Nemate upita za ovu nekretninu.</p>";
            }

            // Inicijalizacija carousela
            let trenutniIndex = 0;

            function prikaziElement(index) {
                const upitiCarousel = document.getElementById('upiti-carousel');
                const upitDivs = upitiCarousel.getElementsByClassName('upit'); // Ažurirani popis svih upita u DOM-u
                Array.from(upitDivs).forEach((upit, i) => {
                    upit.style.display = (i === index) ? 'block' : 'none';
                });
               
            }

            function sljedeci() {
                trenutniIndex = (trenutniIndex + 1) % upitiArray.length;
                prikaziElement(trenutniIndex);

                // Ako smo došli do zadnjeg upita, pozivamo loadNextUpiti da doda nove
                if (trenutniIndex === upitiArray.length - 1 && !allUpitiLoaded) {
                    loadNextUpiti();
                }
                
            }

            function prethodni() {
                trenutniIndex = (trenutniIndex - 1 + upitiArray.length) % upitiArray.length;
                prikaziElement(trenutniIndex);
            }

            document.querySelector('.carousel-nav .next').addEventListener('click', sljedeci);
            document.querySelector('.carousel-nav .prev').addEventListener('click', prethodni);

            // Prikazivanje prvog upita
            prikaziElement(trenutniIndex);

            // Funkcija za učitavanje upita u carousel
            function loadUpiti(startIndex, endIndex) {
                const upitiCarousel = document.getElementById('upiti-carousel');
                upitiArray.slice(startIndex, endIndex).forEach(upit => {
                    const divUpit = document.createElement('div');
                    divUpit.classList.add('upit');
                    divUpit.style.display = 'none';
                    divUpit.innerHTML = `
                        <p><strong>Username:</strong> ${upit.korisnik_username}</p>
                        <p>${upit.tekst_upita}</p>
                    `;
                    upitiCarousel.appendChild(divUpit);
                });
             

            }

            // Funkcija za učitavanje sljedeće stranice upita
            function loadNextUpiti() {
                if (allUpitiLoaded) return;

                fetch(`/next/upiti/nekretnina/${nekretninaId}?page=${currentPage + 1}`)
                    .then(response => response.json())
                    .then(newUpiti => {
                        if (newUpiti.length === 0) {
                            allUpitiLoaded = true;
                            return;
                        }

                        // Povećaj stranicu
                        currentPage++;

                        // Dodaj nove upite u varijablu
                        upitiArray.push(...newUpiti);

                        // Učitaj nove upite u carousel
                        loadUpiti(currentPage * 3, (currentPage + 1) * 3);
                    })
                    .catch(error => console.error("Greška pri učitavanju sljedećih upita:", error));
            }
        })
        .catch(error => {
            console.error("Greška pri dohvaćanju detalja nekretnine:", error);
            const detaljiDiv = document.getElementById('detalji');
            detaljiDiv.innerHTML = "<p>Greška pri učitavanju podataka. Pokušajte ponovo kasnije.</p>";
        });
});
