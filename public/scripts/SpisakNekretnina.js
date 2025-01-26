let SpisakNekretnina = function () {
    //privatni atributi modula
    let listaNekretnina = [];
    let listaKorisnika = [];


    //implementacija metoda
    let init = function (listaNekretnina, listaKorisnika) {
        this.listaNekretnina = listaNekretnina;
        this.listaKorisnika = listaKorisnika;
    }

    let filtrirajNekretnine = function (kriterij) {
        return this.listaNekretnina.filter(nekretnina => {
            // Filtriranje po tipu nekretnine
            if (kriterij.tip_nekretnine && nekretnina.tip_nekretnine !== kriterij.tip_nekretnine) {
                return false;
            }

            // Filtriranje po minimalnoj kvadraturi
            if (kriterij.min_kvadratura && nekretnina.kvadratura < kriterij.min_kvadratura) {
                return false;
            }

            // Filtriranje po maksimalnoj kvadraturi
            if (kriterij.max_kvadratura && nekretnina.kvadratura > kriterij.max_kvadratura) {
                return false;
            }

            // Filtriranje po minimalnoj cijeni
            if (kriterij.min_cijena && nekretnina.cijena < kriterij.min_cijena) {
                return false;
            }

            // Filtriranje po maksimalnoj cijeni
            if (kriterij.max_cijena && nekretnina.cijena > kriterij.max_cijena) {
                return false;
            }

            // Filtriranje po lokaciji
            if (kriterij.lokacija && nekretnina.lokacija !== kriterij.lokacija) {
                return false;
            }

            // Filtriranje po tipu grijanja
            if (kriterij.tip_grijanja && nekretnina.tip_grijanja !== kriterij.tip_grijanja) {
                return false;
            }

            // Filtriranje po minimalnoj godini izgradnje
            if (kriterij.min_godina_izgradnje && nekretnina.godina_izgradnje < kriterij.min_godina_izgradnje) {
                return false;
            }

            // Filtriranje po maksimalnoj godini izgradnje
            if (kriterij.max_godina_izgradnje && nekretnina.godina_izgradnje > kriterij.max_godina_izgradnje) {
                return false;
            }


            // Filtriranje po datumu objave
            if (kriterij.datum_objave) {
                console.log("ulazak");
                let datumObjave = new Date(nekretnina.datum_objave.split('.').reverse().join('-'));
                datumObjave.setHours(0, 0, 0, 0);
datumObjave = new Date(datumObjave.toLocaleString("en-GB", { timeZone: "Europe/Sarajevo" }));
                let uneseniDatum = new Date(kriterij.datum_objave.split('.').reverse().join('-'));
                uneseniDatum.setHours(0, 0, 0, 0);
uneseniDatum = new Date(uneseniDatum.toLocaleString("en-GB", { timeZone: "Europe/Sarajevo" }));
                console.log(datumObjave);
                console.log(uneseniDatum);
                if (datumObjave.getTime() !== uneseniDatum.getTime()) {
                    return false;
                }
               
            }

            return true;
        });
    }

    let ucitajDetaljeNekretnine = function (id) {
        return listaNekretnina.find(nekretnina => nekretnina.id === id) || null;
    }


    return {
        init: init,
        filtrirajNekretnine: filtrirajNekretnine,
        ucitajDetaljeNekretnine: ucitajDetaljeNekretnine
    }
};