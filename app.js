const express = require('express');
const app = express();
const port = 3000;



app.use(express.static('public'));

app.get('/', (req, res) => {
    res.send("Server del mio blog");
});

app.get('/bacheca', (req, res) => {
    const posts = [
        {
            titolo: 'Ciambellone',
            contenuto: 'Ricetta',
            Img: 'images/ciambellone.jpeg',
            tags: [
                'Mio blog',
                'Mie ricette'
            ]
        },
        {
            titolo: 'Cracker barbabietola',
            contenuto: 'Ricetta',
            Img: 'images/cracker_barbabietola.jpeg',
            tags: [
                'Mio blog',
                'Mie ricette'
            ]
        },
        {
            titolo: 'Pane fritto dolce',
            contenuto: 'Ricetta',
            Img: 'images/pane_fritto_dolce.jpeg',
            tags: [
                'Mio blog',
                'Mie ricette'
            ]
        },
        {
            titolo: 'Pasta barbabietola',
            contenuto: 'Ricetta',
            Img: 'images/pasta_barbabietola.jpeg',
            tags: [
                'Mio blog',
                'Mie ricette'
            ]
        },
        {
            titolo: 'Torta paesana',
            contenuto: 'Ricetta',
            Img: 'images/torta_paesana.jpeg',
            tags: [
                'Mio blog',
                'Mie ricette'
            ]
        }
    ];
    res.json(posts);

});

app.listen(port, () => {
    console.log(`example listening on port ${port}`);
});