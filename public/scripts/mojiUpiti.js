document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('upiti-container');

    PoziviAjax.getMojiUpiti((error, data) => {
        if (error) {
            container.innerHTML = `<p>Greška pri dohvaćanju upita: ${error.statusText || 'Nepoznata greška'}</p>`;
            return;
        }

        if (data.length === 0) {
            container.innerHTML = '<p>Nemate upita.</p>';
            return;
        }

        const list = document.createElement('ul');
        data.forEach(upit => {
            const listItem = document.createElement('li');
            listItem.innerHTML = `
                <p><strong>ID nekretnine:</strong> ${upit.id_nekretnine}</p>
                <p><strong>Tekst upita:</strong> ${upit.tekst_upita}</p>
            `;
            list.appendChild(listItem);
        });

        container.innerHTML = '';
        container.appendChild(list);
    });
});
