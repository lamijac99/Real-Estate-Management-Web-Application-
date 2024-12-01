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
            tip_grijanja: "klima uređaj",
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
            naziv: "Uredski prostor",
            kvadratura: 15,
            cijena: 2500,
            tip_grijanja: "klima uređaj",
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
            naziv: "Uredski prostor",
            kvadratura: 150,
            cijena: 100000,
            tip_grijanja: "klima uređaj",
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

    const rezultatiElement = document.getElementById("rezultati");
    const izracunajBtn = document.getElementById("izracunaj-btn");
    
    izracunajBtn.addEventListener("click", () => {
        const tipNekretnine = document.getElementById("tip_nekretnine").value;
        const minKvadratura = parseFloat(document.getElementById("min_kvadratura").value) || 0;
        const maxKvadratura = parseFloat(document.getElementById("max_kvadratura").value) || Infinity;
        const minCijena = parseFloat(document.getElementById("min_cijena").value) || 0;
        const maxCijena = parseFloat(document.getElementById("max_cijena").value) || Infinity;
    
    
        let kriterij = {
            tip_nekretnine: tipNekretnine, 
            min_kvadratura: minKvadratura, 
            max_kvadratura: maxKvadratura, 
            min_cijena: minCijena, 
            max_cijena: maxCijena 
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

    


});
