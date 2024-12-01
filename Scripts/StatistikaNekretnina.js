let StatistikaNekretnina = function () {
    let instancaSpisakNekretnina = SpisakNekretnina();  
  
    let init = function (listaNekretnina, listaKorisnika) {
        instancaSpisakNekretnina.init(listaNekretnina, listaKorisnika);
    }
  
    let prosjecnaKvadratura = function (kriterij) {
        let filtrirane = instancaSpisakNekretnina.filtrirajNekretnine(kriterij);
        let ukupnaKvadratura = filtrirane.reduce((sum, nekretnina) => sum + nekretnina.kvadratura, 0);
        return ukupnaKvadratura / filtrirane.length;
    }
   
    let outlier = function (kriterij, nazivSvojstva) {
       
        let filtrirane = instancaSpisakNekretnina.filtrirajNekretnine(kriterij);
        let srednjaVrijednostSvih = instancaSpisakNekretnina.listaNekretnina.reduce((sum, nekretnina) => sum + nekretnina[nazivSvojstva], 0) / instancaSpisakNekretnina.listaNekretnina.length;
        let outlierNekretnina = filtrirane.reduce((outlier, nekretnina) => {
            let odstupanje = Math.abs(nekretnina[nazivSvojstva] - srednjaVrijednostSvih);
            if (odstupanje > Math.abs(outlier[nazivSvojstva] - srednjaVrijednostSvih)) {
                return nekretnina;
            }
            return outlier;
        }, filtrirane[0]);
    
        return outlierNekretnina;
    }
    
    let mojeNekretnine = function (korisnik) {
        return instancaSpisakNekretnina.listaNekretnina.filter(nekretnina => {
            return nekretnina.upiti.some(upit => upit.korisnik_id === korisnik.id);
        }).sort((a, b) => b.upiti.length - a.upiti.length);
    }

    let histogramCijena = function (periodi, rasponiCijena) {
        let histogram = [];
    
        let nekretninePoPeriodima = {};
        for (let i = 0; i < periodi.length; i++) {
            nekretninePoPeriodima[i] = instancaSpisakNekretnina.listaNekretnina.filter(nekretnina => {
                let datumObjave = new Date(nekretnina.datum_objave.split('.').reverse().join('-'));
                return datumObjave >= new Date(periodi[i].od) && datumObjave <= new Date(periodi[i].do);
            });
    
            console.log(`Period ${i}: ${periodi[i].od} - ${periodi[i].do}, Broj nekretnina: ${nekretninePoPeriodima[i].length}`);
        }

        for (let i = 0; i < periodi.length; i++) {
            for (let j = 0; j < rasponiCijena.length; j++) {
                let nekretnineUPerioduRasponu = nekretninePoPeriodima[i].filter(nekretnina => {
                    return nekretnina.cijena >= rasponiCijena[j].od && nekretnina.cijena <= rasponiCijena[j].do;
                });
    
                let brojNekretnina = nekretnineUPerioduRasponu.length;
    
               
                console.log(`Period ${i}, Cjenovni raspon ${j}: ${rasponiCijena[j].od} - ${rasponiCijena[j].do}, Broj nekretnina: ${brojNekretnina}`);
                
                if (brojNekretnina > 0) {
                    console.log(`Nekretnine za period ${i} i cjenovni raspon ${j}:`);
                    nekretnineUPerioduRasponu.forEach((nekretnina, index) => {
                        console.log(`  Nekretnina ${index + 1}: ${JSON.stringify(nekretnina)}`);
                    });
                }
    
                histogram.push({
                    indeksPerioda: i,
                    indeksRasponaCijena: j,
                    brojNekretnina: brojNekretnina,
                });
            }
        }
    
        console.log("Histogram cijena:");
        console.log(histogram);
    
        return histogram;
    }
    
    
    return {
        init: init,
        prosjecnaKvadratura: prosjecnaKvadratura,
        outlier: outlier,
        mojeNekretnine: mojeNekretnine,
        histogramCijena: histogramCijena
    }
};
