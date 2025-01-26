document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const nekretninaId = parseInt(urlParams.get('id'));

    if (!nekretninaId) {
        alert("Nema ID nekretnine u URL-u.");
        return;
    }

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

            document.getElementById('lokacija-link').addEventListener('click', (e) => {
                e.preventDefault();
                const lokacija = data.lokacija;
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

    fetch(`/nekretnina/${nekretninaId}/interesovanja`)
        .then(response => response.json())
        .then(interesovanja => {
            const interesovanjaCarousel = document.getElementById('upiti-carousel');
            
            if (interesovanja.length === 0) {
                interesovanjaCarousel.innerHTML = "<p>Nemate interesovanja za ovu nekretninu.</p>";
                return;
            }

            interesovanja.forEach(interesovanje => {
                const divInteresovanje = document.createElement('div');
                divInteresovanje.classList.add('interesovanje');
                divInteresovanje.style.display = 'none';

                let content = `
                    <p><strong>ID:</strong> ${interesovanje.korisnik_id}</p>
                    <p><strong>Korisnik:</strong> ${interesovanje.korisnik_ime} ${interesovanje.korisnik_prezime} (${interesovanje.korisnik_username})</p>
                    <p><strong>Tip:</strong> ${interesovanje.tip}</p>
                    <p><strong>Tekst:</strong> ${interesovanje.tekst_ponude}</p>
                `;

                if (interesovanje.tip === 'Zahtjev') {
                    content += `<p><strong>Status:</strong> ${interesovanje.status || 'N/A'}</p>`;
                    content += `<p><strong>Datum:</strong> ${interesovanje.datum || 'N/A'}</p>`;
                } else if (interesovanje.tip === 'Ponuda') {
                    content += `<p><strong>Status:</strong> ${interesovanje.status || 'N/A'}</p>`;
                }

                divInteresovanje.innerHTML = content;
                interesovanjaCarousel.appendChild(divInteresovanje);
            });

            let currentIndex = 0;
            const totalInteresovanja = interesovanja.length;
            const allItems = document.querySelectorAll('.interesovanje');
            allItems[currentIndex].style.display = 'block';

            function nextItem() {
                allItems[currentIndex].style.display = 'none';
                currentIndex = (currentIndex + 1) % totalInteresovanja;
                allItems[currentIndex].style.display = 'block';
            }

            function prevItem() {
                allItems[currentIndex].style.display = 'none';
                currentIndex = (currentIndex - 1 + totalInteresovanja) % totalInteresovanja;
                allItems[currentIndex].style.display = 'block';
            }

            document.querySelector('.carousel-nav .next').addEventListener('click', nextItem);
            document.querySelector('.carousel-nav .prev').addEventListener('click', prevItem);
        })
        .catch(error => {
            console.error("Greška pri dohvaćanju interesovanja:", error);
            document.getElementById('upiti-carousel').innerHTML = "<p>Greška pri učitavanju interesovanja. Pokušajte ponovo kasnije.</p>";
        });
});
