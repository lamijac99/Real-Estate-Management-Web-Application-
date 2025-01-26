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
    let upitiArray = [];

    // Dohvaćanje detalja nekretnine
    fetch(`/nekretnina/${nekretninaId}`)
        .then(response => response.json())
        .then(data => {
            document.getElementById('slika-nekretnine').src = `../Resources/${data.id}.jpg`;
            document.getElementById('naziv-nekretnine').innerHTML = `<strong>Naziv:</strong> ${data.naziv}`;
            document.getElementById('kvadratura-nekretnine').innerHTML = `<strong>Kvadratura:</strong> ${data.kvadratura} m²`;
            document.getElementById('cijena-nekretnine').innerHTML = `<strong>Cijena:</strong> ${data.cijena} KM`;
            document.getElementById('tip-grijanja').innerHTML = `<strong>Tip grijanja:</strong> ${data.tip_grijanja}`;
            document.getElementById('lokacija-nekretnine').innerHTML = `<strong>Lokacija:</strong> <span id="lokacija-link">${data.lokacija}</span>`;
            document.getElementById('godina-izgradnje').innerHTML = `<strong>Godina izgradnje:</strong> ${data.godina_izgradnje}`;
            document.getElementById('datum-objave').innerHTML = `<strong>Datum objave oglasa:</strong> ${data.datum_objave}`;
            document.getElementById('opis-nekretnine').innerHTML = `<strong>Opis:</strong> ${data.opis}`;

            const upitiCarousel = document.getElementById('upiti-carousel');
            if (data.upiti && data.upiti.length > 0) {
                totalUpiti = data.upiti.length;
                upitiArray = data.upiti;
                loadUpiti(0, 3); // Učitaj prvih 3 upita
            } else {
                upitiCarousel.innerHTML = "<p>Nemate upita za ovu nekretninu.</p>";
            }

            let trenutniIndex = 0;

            function prikaziElement(index) {
                const upitiCarousel = document.getElementById('upiti-carousel');
                const upitDivs = upitiCarousel.getElementsByClassName('upit');
                Array.from(upitDivs).forEach((upit, i) => {
                    upit.style.display = (i === index) ? 'block' : 'none';
                });
            }

            function sljedeci() {
                trenutniIndex = (trenutniIndex + 1) % upitiArray.length;
                prikaziElement(trenutniIndex);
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

            prikaziElement(trenutniIndex);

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

            function loadNextUpiti() {
                if (allUpitiLoaded) return;

                fetch(`/next/upiti/nekretnina/${nekretninaId}?page=${currentPage + 1}`)
                    .then(response => response.json())
                    .then(newUpiti => {
                        if (newUpiti.length === 0) {
                            allUpitiLoaded = true;
                            return;
                        }

                        currentPage++;
                        upitiArray.push(...newUpiti);
                        loadUpiti(currentPage * 3, (currentPage + 1) * 3);
                    })
                    .catch(error => console.error("Greška pri učitavanju sljedećih upita:", error));
            }

            // Funkcionalnost za prikaz top 5 nekretnina na lokaciji
            document.getElementById('lokacija-link').addEventListener('click', (e) => {
                e.preventDefault();
                const lokacija = data.lokacija;  // Direktno dohvaćanje iz data objekta
                const top5Container = document.getElementById('top5-nekretnine');
        
                if (!lokacija) {
                    alert("Lokacija nije dostupna.");
                    return;
                }
        
                fetch(`/nekretnine/top5?lokacija=${encodeURIComponent(lokacija)}`)
                    .then(response => response.json())
                    .then(top5Nekretnine => {
                        if (top5Nekretnine.length === 0) {
                            top5Container.innerHTML = `<p>Nema nekretnina za prikaz na odabranoj lokaciji.</p>`;
                            return;
                        }
        
                        top5Container.innerHTML = '<h4>Top 5 nekretnina na lokaciji:</h4>';
                        const lista = document.createElement('ul');
                        top5Nekretnine.forEach(nekretnina => {
                            const item = document.createElement('li');
                            item.innerHTML = `
                                <p><strong>${nekretnina.naziv}</strong> - ${nekretnina.cijena} KM</p>
                                <p>Kvadratura: ${nekretnina.kvadratura} m²</p>
                                <p>Datum objave: ${nekretnina.datum_objave}</p>
                            `;
                            lista.appendChild(item);
                        });
                        top5Container.appendChild(lista);
                    })
                    .catch(error => {
                        console.error("Greška pri dohvaćanju top 5 nekretnina:", error);
                        top5Container.innerHTML = `<p>Greška pri dohvaćanju nekretnina. Pokušajte ponovo kasnije.</p>`;
                    });
            });

        })
        .catch(error => {
            console.error("Greška pri dohvaćanju detalja nekretnine:", error);
            document.getElementById('detalji').innerHTML = "<p>Greška pri učitavanju podataka. Pokušajte ponovo kasnije.</p>";
        });
});
