const express = require('express');
const session = require("express-session");
const path = require('path');
const fs = require('fs').promises; 
const bcrypt = require('bcrypt');

const app = express();
const PORT = 3000;

app.use(session({
  secret: 'tajna sifra',
  resave: true,
  saveUninitialized: true
}));

app.use(express.static(__dirname + '/public'));

app.use(express.json());


const { Sequelize } = require('sequelize');


const sequelize = new Sequelize('wt24', 'root', 'password', {
  host: 'localhost',
  dialect: 'mysql',
});

sequelize.authenticate()
  .then(() => {
    console.log('Veza sa bazom uspješna!');
  })
  .catch(err => {
    console.error('Nema veze sa bazom:', err);
  });

app.use(express.json());

/* ---------------- SERVING HTML -------------------- */

// Async function for serving html files
async function serveHTMLFile(req, res, fileName) {
  const htmlPath = path.join(__dirname, 'public/html', fileName);
  try {
    const content = await fs.readFile(htmlPath, 'utf-8');
    res.send(content);
  } catch (error) {
    console.error('Error serving HTML file:', error);
    res.status(500).json({ greska: 'Internal Server Error' });
  }
}

// Array of HTML files and their routes
const routes = [
  { route: '/nekretnine.html', file: 'nekretnine.html' },
  { route: '/detalji.html', file: 'detalji.html' },
  { route: '/meni.html', file: 'meni.html' },
  { route: '/prijava.html', file: 'prijava.html' },
  { route: '/profil.html', file: 'profil.html' },
  // Practical for adding more .html files as the project grows
];

// Loop through the array so HTML can be served
routes.forEach(({ route, file }) => {
  app.get(route, async (req, res) => {
    await serveHTMLFile(req, res, file);
  });
});

/* ----------- SERVING OTHER ROUTES --------------- */

// Async function for reading json data from data folder 
async function readJsonFile(filename) {
  const filePath = path.join(__dirname, 'data', `${filename}.json`);
  try {
    const rawdata = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(rawdata);
  } catch (error) {
    throw error;
  }
}

// Async function for reading json data from data folder 
async function saveJsonFile(filename, data) {
  const filePath = path.join(__dirname, 'data', `${filename}.json`);
  try {
    await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf-8');
  } catch (error) {
    throw error;
  }
}



const moment = require('moment');

let loginAttempts = {};

function logLoginAttempt(username, status) {
  const dateTime = moment().format('YYYY-MM-DD HH:mm:ss');
  const logMessage = `[${dateTime}] - username: "${username}" - status: "${status}"\n`;

  fs.appendFile(path.join(__dirname, 'prijave.txt'), logMessage, (err) => {
      if (err) {
          console.error('Greskica:', err);
      }
  });
}

//  
const { Korisnik } = require('./models'); 
const { Nekretnina } = require('./models');  //  
const { Upit } = require('./models');  // 
const { Zahtjev } = require('./models');
const { Ponuda } =  require('./models');



app.post('/login', async (req, res) => {
  const { username, password } = req.body;

  
  if (loginAttempts[username]) {
    const userAttempts = loginAttempts[username];

    if (userAttempts.blockedUntil && Date.now() < userAttempts.blockedUntil) {
      return res.status(429).json({ greska: 'Previše neuspješnih pokušaja. Pokušajte ponovo za 1 minutu.' });
    } else if (userAttempts.blockedUntil && Date.now() >= userAttempts.blockedUntil) {
      userAttempts.attempts = 0;
      userAttempts.blockedUntil = null;
    }
  }

  try {
   
    const korisnik = await Korisnik.findOne({
      where: {
        username: username
      }
    });

    if (korisnik) {
     
      const isPasswordMatched = await bcrypt.compare(password, korisnik.password);

      if (isPasswordMatched) {
        req.session.username = korisnik.username;
        logLoginAttempt(username, 'uspješno');
        
        
        loginAttempts[username] = { attempts: 0, blockedUntil: null };
        
        return res.json({ poruka: 'Uspješna prijava' });
      } else {
        logLoginAttempt(username, 'neuspješno');
        
        if (!loginAttempts[username]) {
          loginAttempts[username] = { attempts: 0, blockedUntil: null };
        }

        loginAttempts[username].attempts += 1;

        if (loginAttempts[username].attempts >= 3) {
          loginAttempts[username].blockedUntil = Date.now() + 60000; 
          return res.status(429).json({ greska: 'Previše neuspješnih pokušaja. Pokušajte ponovo za 1 minutu.' });
        }

        return res.json({ poruka: 'Neuspješna prijava' });
      }
    } else {
      return res.json({ poruka: 'Neuspješna prijava' });
    }
  } catch (error) {
    console.error('Error during login:', error);
    res.status(500).json({ greska: 'Internal Server Error' });
  }
});
//  1. kod za drugu rutu
app.get('/nekretnine/top5', async (req, res) => {
  const { lokacija } = req.query;

  if (!lokacija) {
      return res.status(400).json({ greska: 'Lokacija je obavezna' });
  }

  try {
      
      const nekretnine = await Nekretnina.findAll({
          where: Sequelize.where(
              Sequelize.fn('LOWER', Sequelize.col('lokacija')), 
              Sequelize.fn('LOWER', lokacija) 
          ),
          order: [['datum_objave', 'DESC']], 
          limit: 5 
      });

      if (nekretnine.length === 0) {
          return res.status(404).json({ greska: 'Nema nekretnina na toj lokaciji' });
      }

      
      const rezultat = nekretnine.map(n => ({
          id: n.id,
          lokacija: n.lokacija,
          cijena: n.cijena,
          kvadratura: n.kvadratura,
          opis: n.opis,
          datum_objave: n.datum_objave
      }));

      res.status(200).json(rezultat);
  } catch (error) {
      console.error('Greška pri dohvaćanju nekretnina:', error);
      res.status(500).json({ greska: 'Greška na serveru' });
  }
});


app.post('/logout', (req, res) => {
  // Check if the user is authenticated
  if (!req.session.username) {
    // User is not logged in
    return res.status(401).json({ greska: 'Neautorizovan pristup' });
  }

  // Clear all information from the session
  req.session.destroy((err) => {
    if (err) {
      console.error('Error during logout:', err);
      res.status(500).json({ greska: 'Internal Server Error' });
    } else {
      res.status(200).json({ poruka: 'Uspješno ste se odjavili' });
    }
  });
});


app.get('/korisnik', async (req, res) => {
  // Check if the username is present in the session
  if (!req.session.username) {
    // User is not logged in
    return res.status(401).json({ greska: 'Neautorizovan pristup' });
  }

  const username = req.session.username;

  try {
    // Fetch the user data from the database using Sequelize
    const user = await Korisnik.findOne({ where: { username: username } });

    if (!user) {
      // User not found
      return res.status(401).json({ greska: 'Neautorizovan pristup' });
    }

    // Send user data without the password
    const userData = {
      id: user.id,
      ime: user.ime,
      prezime: user.prezime,
      username: user.username,
     
      // Do not include password for security reasons
    };

    res.status(200).json(userData);
  } catch (error) {
    console.error('Error fetching user data:', error);
    res.status(500).json({ greska: 'Internal Server Error' });
  }
});

//1. kod za trecu rutu
app.post('/upit', async (req, res) => {
  // Provjeravamo da li je korisnik autentifikovan
  if (!req.session.username) {
    return res.status(401).json({ greska: 'Neautorizovan pristup' });
  }

  const { nekretnina_id, tekst_upita } = req.body;

  try {
    const loggedInUser = await Korisnik.findOne({ where: { username: req.session.username } });

    if (!loggedInUser) {
      return res.status(401).json({ greska: 'Korisnik nije pronađen' });
    }

    const nekretnina = await Nekretnina.findByPk(nekretnina_id);

    if (!nekretnina) {
      return res.status(400).json({ greska: `Nekretnina sa id-em ${nekretnina_id} ne postoji` });
    }

    // Provjera broja upita koje je korisnik već napravio za tu nekretninu
    const brojUpita = await Upit.count({
      where: {
        korisnik_id: loggedInUser.id,
        nekretnina_id: nekretnina_id,
      },
    });

    if (brojUpita >= 3) {
      return res.status(429).json({ greska: 'Previše upita za istu nekretninu' });
    }

    // Dodavanje novog upita
    await Upit.create({
      korisnik_id: loggedInUser.id,
      nekretnina_id: nekretnina_id,
      tekst_upita: tekst_upita,
    });

    res.status(200).json({ poruka: 'Upit je uspješno dodan' });
  } catch (error) {
    console.error('Greška prilikom obrade upita:', error);
    res.status(500).json({ greska: 'Internal Server Error' });
  }
});


//1.  cetvrta ruta
app.get('/upiti/moji', async (req, res) => {
  if (!req.session.username) {
    return res.status(401).json({ greska: 'Neautorizovan pristup' });
  }

  try {
   
    const loggedInUser = await Korisnik.findOne({
      where: { username: req.session.username }
    });

    if (!loggedInUser) {
      return res.status(401).json({ greska: 'Neautorizovan pristup' });
    }

   
    const upiti = await Upit.findAll({
      where: { korisnik_id: loggedInUser.id },
      include: {
        model: Nekretnina,
        attributes: ['id', 'naziv', 'lokacija'] 
      }
    });

    if (upiti.length === 0) {
      return res.status(404).json([]); 
    }

    
    const korisnikoviUpiti = upiti.map(upit => ({
      id_nekretnine: upit.Nekretnina.id,
      tekst_upita: upit.tekst_upita,
      lokacija_nekretnine: upit.Nekretnina.lokacija, // 
      naziv_nekretnine: upit.Nekretnina.naziv  // 
    }));

    // 
    return res.status(200).json(korisnikoviUpiti);
  } catch (error) {
    console.error('Greška prilikom dohvaćanja korisnikovih upita:', error);
    res.status(500).json({ greska: 'Internal Server Error' });
  }
});

app.put('/korisnik', async (req, res) => {
  // Check if the user is authenticated
  if (!req.session.username) {
    // User is not logged in
    return res.status(401).json({ greska: 'Neautorizovan pristup' });
  }

  // Get data from the request body
  const { ime, prezime, username, password } = req.body;

  try {
    // Read user data from the JSON file
    const users = await readJsonFile('korisnici');

    // Find the user by username
    const loggedInUser = users.find((user) => user.username === req.session.username);

    if (!loggedInUser) {
      // User not found (should not happen if users are correctly managed)
      return res.status(401).json({ greska: 'Neautorizovan pristup' });
    }

    // Update user data with the provided values
    if (ime) loggedInUser.ime = ime;
    if (prezime) loggedInUser.prezime = prezime;
    if (username) loggedInUser.username = username;
    if (password) {
      // Hash the new password
      const hashedPassword = await bcrypt.hash(password, 10);
      loggedInUser.password = hashedPassword;
    }

    // Save the updated user data back to the JSON file
    await saveJsonFile('korisnici', users);
    res.status(200).json({ poruka: 'Podaci su uspješno ažurirani' });
  } catch (error) {
    console.error('Error updating user data:', error);
    res.status(500).json({ greska: 'Internal Server Error' });
  }
});


app.get('/nekretnine', async (req, res) => {
  try {
    
    const nekretnineData = await Nekretnina.findAll();

   
    res.json(nekretnineData);
  } catch (error) {
    console.error('Error fetching properties data:', error);
    res.status(500).json({ greska: 'Internal Server Error' });
  }
});


//1.  peta ruta
app.get('/nekretnina/:id', async (req, res) => {
  try {
    
    const nekretninaId = parseInt(req.params.id);

    
    const nekretnina = await Nekretnina.findOne({
      where: { id: nekretninaId },
      include: {
        model: Upit, 
        as: 'upiti', 
        attributes: ['korisnik_id', 'tekst_upita'], 
        limit: 3,
        order: [['id', 'DESC']] 
      }
    });

    if (!nekretnina) {
     
      return res.status(404).json({ greska: `Nekretnina sa id-em ${nekretninaId} nije pronađena.` });
    }

    
    const detaljiNekretnine = {
      id: nekretnina.id,
      lokacija: nekretnina.lokacija,
      cijena: nekretnina.cijena,
      kvadratura: nekretnina.kvadratura,
      opis: nekretnina.opis,
      upiti: nekretnina.upiti 
    };

    return res.status(200).json(detaljiNekretnine);
  } catch (error) {
    console.error('Greška prilikom dohvaćanja detalja nekretnine:', error);
    return res.status(500).json({ greska: 'Internal Server Error' });
  }
});


// 1. sesta ruta
app.get('/next/upiti/nekretnina/:id', async (req, res) => {
  try {
    
    const nekretninaId = parseInt(req.params.id);
    const page = parseInt(req.query.page);

    
    if (isNaN(page) || page < 1) {
      return res.status(400).json({ greska: "Pogrešan parametar 'page'. Mora biti broj >= 1." });
    }

    
    const nekretnina = await Nekretnina.findByPk(nekretninaId, {
      include: {
        model: Upit,
        as: 'upiti', // 
        attributes: ['korisnik_id', 'tekst_upita'],  
        order: [['id', 'DESC']], 
        limit: 3, 
        offset: (page ) * 3, 
      }
    });

    if (!nekretnina) {
      return res.status(404).json({ greska: `Nekretnina sa id-em ${nekretninaId} nije pronađena.` });
    }

    const upiti = nekretnina.upiti;

    if (upiti.length === 0) {
      return res.status(404).json([]);
    }

    const odgovor = upiti.map(upit => ({
      korisnik_id: upit.korisnik_id,
      tekst_upita: upit.tekst_upita
    }));

    return res.status(200).json(odgovor);
  } catch (error) {
    console.error('Greška prilikom paginacije upita:', error);
    return res.status(500).json({ greska: 'Internal Server Error' });
  }
});







/* ----------------- MARKETING ROUTES ----------------- */

// Route that increments value of pretrage for one based on list of ids in nizNekretnina
app.post('/marketing/nekretnine', async (req, res) => {
  const { nizNekretnina } = req.body;

  try {
    // Load JSON data
    let preferencije = await readJsonFile('preferencije');

    // Check format
    if (!preferencije || !Array.isArray(preferencije)) {
      console.error('Neispravan format podataka u preferencije.json.');
      res.status(500).json({ error: 'Internal Server Error' });
      return;
    }

    // Init object for search
    preferencije = preferencije.map((nekretnina) => {
      nekretnina.pretrage = nekretnina.pretrage || 0;
      return nekretnina;
    });

    // Update atribute pretraga
    nizNekretnina.forEach((id) => {
      const nekretnina = preferencije.find((item) => item.id === id);
      if (nekretnina) {
        nekretnina.pretrage += 1;
      }
    });

    // Save JSON file
    await saveJsonFile('preferencije', preferencije);

    res.status(200).json({});
  } catch (error) {
    console.error('Greška prilikom čitanja ili pisanja JSON datoteke:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

app.post('/marketing/nekretnina/:id', async (req, res) => {
  const { id } = req.params;

  try {
    // Read JSON 
    const preferencije = await readJsonFile('preferencije');

    // Finding the needed objects based on id
    const nekretninaData = preferencije.find((item) => item.id === parseInt(id, 10));

    if (nekretninaData) {
      // Update clicks
      nekretninaData.klikovi = (nekretninaData.klikovi || 0) + 1;

      // Save JSON file
      await saveJsonFile('preferencije', preferencije);

      res.status(200).json({ success: true, message: 'Broj klikova ažuriran.' });
    } else {
      res.status(404).json({ error: 'Nekretnina nije pronađena.' });
    }
  } catch (error) {
    console.error('Greška prilikom čitanja ili pisanja JSON datoteke:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

app.post('/marketing/osvjezi/pretrage', async (req, res) => {
  const { nizNekretnina } = req.body || { nizNekretnina: [] };

  try {
    const preferencije = await readJsonFile('preferencije');

    const promjene = nizNekretnina.map((id) => {
      const nekretninaData = preferencije.find((item) => item.id === id);
      return { id, pretrage: nekretninaData ? nekretninaData.pretrage : 0 };
    });

    res.status(200).json({ nizNekretnina: promjene });
  } catch (error) {
    console.error('Greška prilikom čitanja ili pisanja JSON datoteke:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

app.post('/marketing/osvjezi/klikovi', async (req, res) => {
  const { nizNekretnina } = req.body || { nizNekretnina: [] };

  try {
    // Read JSON 
    const preferencije = await readJsonFile('preferencije');

    // Finding the needed objects based on id
    const promjene = nizNekretnina.map((id) => {
      const nekretninaData = preferencije.find((item) => item.id === id);
      return { id, klikovi: nekretninaData ? nekretninaData.klikovi : 0 };
    });

    res.status(200).json({ nizNekretnina: promjene });
  } catch (error) {
    console.error('Greška prilikom čitanja ili pisanja JSON datoteke:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});


app.post('/nekretnina/:id/zahtjev', async (req, res) => {
  if (!req.session.username) {
    return res.status(401).json({ greska: 'Neautorizovan pristup' });
  }

  const { tekst, trazeniDatum } = req.body;
  const nekretninaId = parseInt(req.params.id);

  if (!tekst || !trazeniDatum) {
    return res.status(400).json({ greska: 'Tekst i traženi datum su obavezni' });
  }

  const currentDate = new Date();
  const requestedDate = new Date(trazeniDatum);

  if (requestedDate < currentDate) {
    return res.status(400).json({ greska: 'Traženi datum ne može biti u prošlosti' });
  }

  try {
    const loggedInUser = await Korisnik.findOne({ where: { username: req.session.username } });

    if (!loggedInUser) {
      return res.status(401).json({ greska: 'Korisnik nije pronađen' });
    }

    const nekretnina = await Nekretnina.findByPk(nekretninaId);

    if (!nekretnina) {
      return res.status(400).json({ greska: `Nekretnina sa id-em ${nekretninaId} ne postoji` });
    }

    
    const zahtjev = await Zahtjev.create({
      tekst_upita: tekst,
      trazeniDatum: requestedDate,
      korisnik_id: loggedInUser.id,  
      nekretnina_id: nekretninaId,    
    });

    res.status(201).json({
      poruka: 'Zahtjev za pregled nekretnine je uspješno kreiran',
      zahtjev,
    });
  } catch (error) {
    console.error('Greška prilikom kreiranja zahtjeva:', error);
    res.status(500).json({ greska: 'Greška na serveru' });
  }
});

app.put('/nekretnina/:id/zahtjev/:zid', async (req, res) => {
  if (!req.session.username) {
    return res.status(401).json({ greska: 'Neautorizovan pristup' });
  }

  const { odobren, addToTekst } = req.body;
  const zahtjevId = parseInt(req.params.zid);
  const nekretninaId = parseInt(req.params.id);

  if (typeof odobren !== 'boolean') {
    return res.status(400).json({ greska: 'Odobren mora biti boolean' });
  }

  if (odobren === false && !addToTekst) {
    return res.status(400).json({ greska: 'AddToTekst mora biti prisutan ako odobren nije true' });
  }

  try {
    const loggedInUser = await Korisnik.findOne({ where: { username: req.session.username } });

    if (!loggedInUser) {
      return res.status(401).json({ greska: 'Korisnik nije pronađen' });
    }

    if (!loggedInUser.admin) {
      return res.status(403).json({ greska: 'Samo admin može odgovoriti na zahtjev' });
    }

    const zahtjev = await Zahtjev.findOne({
      where: {
        id: zahtjevId,
        nekretnina_id: nekretninaId,
      },
    });

    if (!zahtjev) {
      return res.status(404).json({ greska: 'Zahtjev nije pronađen' });
    }

    const updatedZahtjev = await zahtjev.update({
      odobren: odobren,
      tekst_upita: addToTekst ? `${zahtjev.tekst_upita} ODGOVOR ADMINA: ${addToTekst}` : zahtjev.tekst_upita,
    });

    res.status(200).json({
      poruka: 'Zahtjev je uspješno ažuriran',
      zahtjev: updatedZahtjev,
    });
  } catch (error) {
    console.error('Greška prilikom ažuriranja zahtjeva:', error);
    res.status(500).json({ greska: 'Greška na serveru' });
  }
});


app.get('/nekretnina/:id/interesovanja', async (req, res) => {
  const nekretninaId = parseInt(req.params.id);

  try {
   
    const nekretnina = await Nekretnina.findByPk(nekretninaId, {
      include: [
        {
          model: Zahtjev,
          as: 'zahtjevi',  
          include: [
            {
              model: Korisnik,
              as: 'Korisnik',  
              attributes: ['id', 'ime', 'prezime', 'username'],
            }
          ]
        },
        {
          model: Upit,
          as: 'upiti',  
          include: [
            {
              model: Korisnik,
              as: 'Korisnik',  
              attributes: ['id', 'ime', 'prezime', 'username'],
            }
          ]
        },
        {
          model: Ponuda,
          as: 'ponude',  
          include: [
            {
              model: Korisnik,
              as: 'Korisnik',  
              attributes: ['id', 'ime', 'prezime', 'username'],
            }
          ]
        }
      ]
    });

    if (!nekretnina) {
      return res.status(404).json({ greska: `Nekretnina sa id-em ${nekretninaId} nije pronađena.` });
    }

    const loggedInUser = req.session.username ? await Korisnik.findOne({ where: { username: req.session.username } }) : null;
    const isAdmin = loggedInUser && loggedInUser.admin;

    const interesovanja = [
      ...nekretnina.zahtjevi.map(zahtjev => {
        return {
          tip: 'Zahtjev',
          korisnik_id: zahtjev.korisnik_id,
          korisnik_ime: zahtjev.Korisnik.ime,
          korisnik_prezime: zahtjev.Korisnik.prezime,
          korisnik_username: zahtjev.Korisnik.username,
          tekst_ponude: zahtjev.tekst_upita,
          cijena: zahtjev.cijena
        };
      }),
      ...nekretnina.upiti.map(upit => {
        return {
          tip: 'Upit',
          korisnik_id: upit.korisnik_id,
          korisnik_ime: upit.Korisnik.ime,
          korisnik_prezime: upit.Korisnik.prezime,
          korisnik_username: upit.Korisnik.username,
          tekst_ponude: upit.tekst_upita,
          cijena: upit.cijena
        };
      }),
      ...nekretnina.ponude.map(ponuda => {
        const isOwnOffer = loggedInUser && ponuda.korisnik_id === loggedInUser.id;
        return {
          tip: 'Ponuda',
          korisnik_id: ponuda.korisnik_id,
          korisnik_ime: ponuda.Korisnik.ime,
          korisnik_prezime: ponuda.Korisnik.prezime,
          korisnik_username: ponuda.Korisnik.username,
          tekst_ponude: ponuda.tekst_upita,
          cijena: isAdmin || isOwnOffer ? ponuda.cijenaPonude : undefined  
        };
      })
    ];

    res.status(200).json(interesovanja);
  } catch (error) {
    console.error('Greška prilikom dohvaćanja interesovanja:', error);
    return res.status(500).json({ greska: 'Internal Server Error' });
  }
});

app.post('/nekretnina/:id/ponuda', async (req, res) => {
  const nekretninaId = parseInt(req.params.id);
  const { tekst, ponudaCijene, datumPonude, idVezanePonude, odbijenaPonuda } = req.body;

  const loggedInUser = req.session.username ? await Korisnik.findOne({ where: { username: req.session.username } }) : null;
  
  if (!loggedInUser) {
    return res.status(401).json({ greska: 'Morate biti prijavljeni za slanje ponude.' });
  }

  try {
    const nekretnina = await Nekretnina.findByPk(nekretninaId);
    if (!nekretnina) {
      return res.status(404).json({ greska: `Nekretnina sa id-em ${nekretninaId} nije pronađena.` });
    }

    if (idVezanePonude === null) {
      const existingPonude = await nekretnina.getPonude();
      const hasRejectedOffer = existingPonude.some(ponuda => ponuda.odbijenaPonuda === true);

      if (hasRejectedOffer) {
        return res.status(400).json({ greska: 'Ne možete dodavati novu ponudu na odbijenu ponudu.' });
      }
    } else {
      const vezanaPonuda = await Ponuda.findByPk(idVezanePonude);
      if (!vezanaPonuda) {
        return res.status(404).json({ greska: `Ponuda sa id-em ${idVezanePonude} nije pronađena.` });
      }

      if (vezanaPonuda.odbijenaPonuda) {
        return res.status(400).json({ greska: 'Ne možete dodavati novu ponudu na odbijenu ponudu.' });
      }

      if (vezanaPonuda.korisnik_id !== loggedInUser.id && !loggedInUser.admin) {
        return res.status(403).json({ greska: 'Nemate pravo odgovarati na ovu ponudu.' });
      }
    }

    const novaPonuda = await Ponuda.create({
      tekst_upita: tekst,
      cijenaPonude: ponudaCijene,
      datumPonude: datumPonude,
      odbijenaPonuda: odbijenaPonuda || false,
      ponuda_id: idVezanePonude || null,
      korisnik_id: loggedInUser.id,
      nekretnina_id: nekretninaId,
    });

    
    if (odbijenaPonuda) {
      await Ponuda.update(
        { odbijenaPonuda: true },
        { where: { ponuda_id: idVezanePonude, odbijenaPonuda: false } }
      );
    }

    res.status(201).json({ poruka: 'Ponuda uspješno kreirana!', ponuda: novaPonuda });
  } catch (error) {
    console.error('Greška prilikom kreiranja ponude:', error);
    return res.status(500).json({ greska: 'Internal Server Error' });
  }
});




app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
