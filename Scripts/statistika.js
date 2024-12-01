document.addEventListener("DOMContentLoaded", () => {
    const listaNekretnina = [
        {
            id: 1,
            tip_nekretnine: "Stan",
            naziv: "Useljiv stan Sarajevo",
            kvadratura: 58,
            cijena: 232000,
            tip_grijanja: "plin",
            lokacija: "Novo Sarajevo",
            godina_izgradnje: 2019,
            datum_objave: "01.10.2023.",
            opis: "Sociis natoque penatibus.",
            upiti: [
                {
                    korisnik_id: 1,
                    tekst_upita: "Nullam eu pede mollis pretium."
                },
                {
                    korisnik_id: 2,
                    tekst_upita: "Phasellus viverra nulla."
                }
            ]
        },
        {
            id: 2,
            tip_nekretnine: "Stan",
            naziv: "Useljiv stan Sarajevo",
            kvadratura: 58,
            cijena: 32000,
            tip_grijanja: "plin",
            lokacija: "Novo Sarajevo",
            godina_izgradnje: 2019,
            datum_objave: "01.10.2009.",
            opis: "Sociis natoque penatibus.",
            upiti: [
                {
                    korisnik_id: 1,
                    tekst_upita: "Nullam eu pede mollis pretium."
                },
                {
                    korisnik_id: 2,
                    tekst_upita: "Phasellus viverra nulla."
                }
            ]
        },
        {
            id: 3,
            tip_nekretnine: "Stan",
            naziv: "Useljiv stan Sarajevo",
            kvadratura: 58,
            cijena: 232000,
            tip_grijanja: "plin",
            lokacija: "Novo Sarajevo",
            godina_izgradnje: 2019,
            datum_objave: "01.10.2003.",
            opis: "Sociis natoque penatibus.",
            upiti: [
              
                {
                    korisnik_id: 3,
                    tekst_upita: "Nullam eu pede mollis pretium."
                }
            ]
        },
        {
            id: 4,
            tip_nekretnine: "Kuća",
            naziv: "Mala kuca",
            kvadratura: 20,
            cijena: 70000,
            tip_grijanja: "struja",
            lokacija: "Centar",
            godina_izgradnje: 2005,
            datum_objave: "20.08.2023.",
            opis: "Magnis dis parturient montes.",
            upiti: [
                {
                    korisnik_id: 1,
                    tekst_upita: "Nullam eu pede mollis pretium."
                },
                {
                    korisnik_id: 2,
                    tekst_upita: "Phasellus viverra nulla."
                },
                {
                    korisnik_id: 3,
                    tekst_upita: "Integer tincidunt."
                }
            ]
        },
        {
            id: 5,
            tip_nekretnine: "Kuća",
            naziv: "Prostrana kuća s vrtom",
            kvadratura: 150,
            cijena: 450000,
            tip_grijanja: "plin",
            lokacija: "Novo Sarajevo",
            godina_izgradnje: 2010,
            datum_objave: "15.11.2023.",
            opis: "Vitae purus eget nulla facilisi.",
            upiti: [
                {
                    korisnik_id: 1,
                    tekst_upita: "Etiam pretium risus in tincidunt."
                }
            ]
        },
        {
            id: 6,
            tip_nekretnine: "Poslovni prostor",
            naziv: "Uredski prostor",
            kvadratura: 75,
            cijena: 250000,
            tip_grijanja: "struja",
            lokacija: "Ilidža",
            godina_izgradnje: 2015,
            datum_objave: "10.09.2023.",
            opis: "Porttitor lacus luctus accumsan.",
            upiti: [
                {
                    korisnik_id: 2,
                    tekst_upita: "Nunc pulvinar sapien et ligula."
                }
            ]
        },
        {
            id: 7,
            tip_nekretnine: "Poslovni prostor",
            naziv: "Uredski prostor1",
            kvadratura: 15,
            cijena: 2500,
            tip_grijanja: "plin",
            lokacija: "Ilidža",
            godina_izgradnje: 2015,
            datum_objave: "10.09.2023.",
            opis: "Porttitor lacus luctus accumsan.",
            upiti: [
                {
                    korisnik_id: 2,
                    tekst_upita: "Nunc pulvinar sapien et ligula."
                }
            ]
        },
        {
            id: 8,
            tip_nekretnine: "Poslovni prostor",
            naziv: "Uredski prostor2",
            kvadratura: 150,
            cijena: 100000,
            tip_grijanja: "plin",
            lokacija: "Ilidža",
            godina_izgradnje: 2015,
            datum_objave: "10.09.2023.",
            opis: "Porttitor lacus luctus accumsan.",
            upiti: [
                {
                    korisnik_id: 2,
                    tekst_upita: "Nunc pulvinar sapien et ligula."
                }
            ]
        }
    ];

    const listaKorisnika = [
        {
            id: 1,
            ime: "Neko",
            prezime: "Nekic",
            username: "username1"
        },
        {
            id: 2,
            ime: "Neko2",
            prezime: "Nekic2",
            username: "username2"
        },
        {
            id: 3,
            ime: "Treci",
            prezime: "Nekic3",
            username: "username3"
        },
        {
            id: 4,
            ime: "Cetvrti",
            prezime: "Nekic4",
            username: "username4"
        }
    ];

    const korisnikSelect = document.getElementById("korisnik");

    listaKorisnika.forEach(korisnik => {
        const option = document.createElement("option");
        option.value = korisnik.id;
        option.textContent = `${korisnik.ime} (${korisnik.username})`;
        korisnikSelect.appendChild(option);
    });

    const rezultatiElement = document.getElementById("rezultati");
    const izracunajBtn = document.getElementById("izracunaj-btn");
    
    izracunajBtn.addEventListener("click", () => {
       const tipNekretnine = document.getElementById("tip_nekretnine").value;
const lokacija = document.getElementById("lokacija").value;
const tipGrijanja = document.getElementById("tip_grijanja").value;
const minKvadratura = parseFloat(document.getElementById("min_kvadratura").value) || 0;
const maxKvadratura = parseFloat(document.getElementById("max_kvadratura").value) || Infinity;
const minCijena = parseFloat(document.getElementById("min_cijena").value) || 0;
const maxCijena = parseFloat(document.getElementById("max_cijena").value) || Infinity;
const minGodinaIzgradnje = parseInt(document.getElementById("min_godina_izgradnje").value) || 0;
const maxGodinaIzgradnje = parseInt(document.getElementById("max_godina_izgradnje").value) || Infinity;
const datumObjave = document.getElementById("datum_objave").value;

let kriterij = {
    tip_nekretnine: tipNekretnine, 
    lokacija: lokacija, 
    tip_grijanja: tipGrijanja,
    min_kvadratura: minKvadratura, 
    max_kvadratura: maxKvadratura, 
    min_cijena: minCijena, 
    max_cijena: maxCijena,
    min_godina_izgradnje: minGodinaIzgradnje,
    max_godina_izgradnje: maxGodinaIzgradnje,
    datum_objave: datumObjave
};

        const instancaStatistika = StatistikaNekretnina();
        instancaStatistika.init(listaNekretnina, listaKorisnika);
        
        let prosjek = instancaStatistika.prosjecnaKvadratura(kriterij);
    
        if (prosjek === null || isNaN(prosjek)) {
            rezultatiElement.textContent = "Nema nekretnina koje odgovaraju zadanim kriterijima.";
        } else {
            rezultatiElement.textContent = `Prosječna kvadratura odabranih nekretnina je ${prosjek} m².`;
        }
    });

    
    //sekcija za korisnikove upite

    prikaziNekretnineBtn.addEventListener("click", () => {
        const korisnikId = parseInt(document.getElementById("korisnik").value);
        if (isNaN(korisnikId)) {
            mojeNekretnineRezultatiElement.textContent = "Molimo vas da izaberete korisnika.";
            return;
        }

        const korisnik = listaKorisnika.find(k => k.id === korisnikId);
        if (!korisnik) {
            mojeNekretnineRezultatiElement.textContent = "Korisnik nije pronađen.";
            return;
        }

        const instancaStatistika = StatistikaNekretnina();
        instancaStatistika.init(listaNekretnina, listaKorisnika);

        const mojeNekretnine = instancaStatistika.mojeNekretnine(korisnik);
        
        if (mojeNekretnine.length === 0) {
            mojeNekretnineRezultatiElement.textContent = "Korisnik nema komentare na nekretninama.";
        } else {
            mojeNekretnineRezultatiElement.innerHTML = "<h3>Nekretnine komentara korisnika:</h3>";
            mojeNekretnine.forEach(nekretnina => {
                const nekretninaElement = document.createElement("div");
                nekretninaElement.textContent = `Naziv: ${nekretnina.naziv}, Tip: ${nekretnina.tip_nekretnine}, Cijena: ${nekretnina.cijena} BAM`;
                mojeNekretnineRezultatiElement.appendChild(nekretninaElement);
            });
        }
    });

    //sekcija za histogram

    const histogramCanvas = document.getElementById("histogram-canvas");
    const ctx = histogramCanvas.getContext("2d");

    document.getElementById("dodaj-period").addEventListener("click", () => {
        const periodiInputs = document.getElementById("periodi-inputs");
        const noviInput = document.createElement("div");
        noviInput.innerHTML = `
           <input type="number" placeholder="Od godine" class="period-od" min="1900" max="2100" />
           <input type="number" placeholder="Do godine" class="period-do" min="1900" max="2100" />
        `;
        periodiInputs.appendChild(noviInput);
    });

    document.getElementById("dodaj-raspon").addEventListener("click", () => {
        const rasponiCijenaInputs = document.getElementById("rasponi-cijena-inputs");
        const noviInput = document.createElement("div");
        noviInput.innerHTML = `
            <input type="number" placeholder="Od cijene" class="raspon-cijena-od" />
            <input type="number" placeholder="Do cijene" class="raspon-cijena-do" />
        `;
        rasponiCijenaInputs.appendChild(noviInput);
    });
    const refreshHistogramBtn = document.getElementById("refresh-histogram");

   
    refreshHistogramBtn.addEventListener("click", () => {
        const periodiInputs = document.querySelectorAll(".period-od, .period-do");
        periodiInputs.forEach(input => input.value = "");
        const rasponiCijenaInputs = document.querySelectorAll(".raspon-cijena-od, .raspon-cijena-do");
        rasponiCijenaInputs.forEach(input => input.value = "");

       
        const canvases = document.querySelectorAll('canvas');
        canvases.forEach(canvas => canvas.parentNode.removeChild(canvas));
    });

    document.getElementById("iscrtaj-histogram").addEventListener("click", () => {
        const periodi = [];
        const periodOdElements = document.querySelectorAll(".period-od");
        const periodDoElements = document.querySelectorAll(".period-do");
        for (let i = 0; i < periodOdElements.length; i++) {
            const od = periodOdElements[i].value;
            const do_ = periodDoElements[i].value;
            if (od && do_) {
                periodi.push({ od: od, do: do_ });
            }
        }

    

        const rasponiCijena = [];
        const rasponOdElements = document.querySelectorAll(".raspon-cijena-od");
        const rasponDoElements = document.querySelectorAll(".raspon-cijena-do");
        for (let i = 0; i < rasponOdElements.length; i++) {
            const od = parseFloat(rasponOdElements[i].value);
            const do_ = parseFloat(rasponDoElements[i].value);
            if (!isNaN(od) && !isNaN(do_) && od <= do_) {
                rasponiCijena.push({ od, do: do_ });
            }
        }

        if (periodi.length === 0 || rasponiCijena.length === 0) {
            alert("Molimo vas da unesete barem jedan period i jedan cjenovni raspon.");
            return;
        }

        const instancaStatistika = StatistikaNekretnina();
        instancaStatistika.init(listaNekretnina, listaKorisnika);

        const histogramData = instancaStatistika.histogramCijena(periodi, rasponiCijena);


const groupedData = periodi.map((_, periodIndex) => {
    return histogramData.filter(item => item.indeksPerioda === periodIndex);
});


groupedData.forEach((data, periodIndex) => {
    const labels = rasponiCijena.map(raspon => `${raspon.od} - ${raspon.do}`);
    
    const dataForPeriod = {
        labels: labels,
        datasets: [{
            label: `Period ${periodIndex + 1}`,
            data: data.map(item => item.brojNekretnina),
            backgroundColor: 'rgba(75, 192, 192, 0.2)',
            borderColor: 'rgba(75, 192, 192, 1)',
            borderWidth: 1
        }]
    };

    const canvas = document.createElement('canvas');
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');

    new Chart(ctx, {
        type: 'bar',
        data: dataForPeriod,
        options: {
            responsive: true,
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Cjenovni raspon'
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Broj nekretnina'
                    }
                }
            }
        }
    });
});

});

//sekcija za outlier


const rezultatiElement1 = document.getElementById("rezultati1");
const outlierBtn = document.getElementById("outlierBtn");

outlierBtn.addEventListener("click", () => {
const tipNekretnine1 = document.getElementById("tip_nekretnine1").value;
const lokacija1 = document.getElementById("lokacija1").value;
const tipGrijanja1 = document.getElementById("tip_grijanja1").value;
const minKvadratura1 = parseFloat(document.getElementById("min_kvadratura1").value) || 0;
const maxKvadratura1 = parseFloat(document.getElementById("max_kvadratura1").value) || Infinity;
const minCijena1 = parseFloat(document.getElementById("min_cijena1").value) || 0;
const maxCijena1 = parseFloat(document.getElementById("max_cijena1").value) || Infinity;
const minGodinaIzgradnje1 = parseInt(document.getElementById("min_godina_izgradnje1").value) || 0;
const maxGodinaIzgradnje1 = parseInt(document.getElementById("max_godina_izgradnje1").value) || Infinity;
const datumObjave1 = document.getElementById("datum_objave1").value;
const nazivSvojstva = document.getElementById("odabir_kriterija1").value;

if (nazivSvojstva === '') {
    alert('Molimo vas da odaberete kriterij (kvadratura ili cijena).');}
   
else{
    console.log(nazivSvojstva);
let kriterij1 = {
 tip_nekretnine: tipNekretnine1, 
 lokacija: lokacija1, 
 tip_grijanja: tipGrijanja1,
 min_kvadratura: minKvadratura1, 
 max_kvadratura: maxKvadratura1, 
 min_cijena: minCijena1, 
 max_cijena: maxCijena1,
 min_godina_izgradnje: minGodinaIzgradnje1,
 max_godina_izgradnje: maxGodinaIzgradnje1,
 datum_objave: datumObjave1
};

     const instancaStatistika = StatistikaNekretnina();
     instancaStatistika.init(listaNekretnina, listaKorisnika);
     
     let outlier = instancaStatistika.outlier(kriterij1,nazivSvojstva);
 
     if (outlier === null ) {
         rezultatiElement1.textContent = "Nema nekretnina koje odgovaraju zadanim kriterijima.";
     } else {
         rezultatiElement1.textContent = `Imamo sljedeci outlier: ${outlier.naziv} .`;
     }}
 });



});
