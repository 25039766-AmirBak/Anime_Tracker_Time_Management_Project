// Import required modules
const express = require('express');

// Create an Express application
const app = express();

// Set EJS as the view engine
app.set('view engine', 'ejs');

// Middleware to parse request bodies
app.use(express.urlencoded({ extended: true }));

// Make app.js access css file in public folder
app.use(express.static('public'));

//Define a route to render the index page
app.get('/', (req, res) => {
    //Filters animeList to show only animes that are favourited
    const favourites = animeList.filter(anime => anime.favourite);
    res.render('index', { animeList, favourites });
});

app.get('/focus', (req, res) => {
    res.render('focus');
});

let animeList= [
    { id: 1, title: 'Naruto', genre: 'Action', Watch_Hours: 2, favourite: false },
    { id: 2, title: 'Oshi No Ko', genre: 'Drama', Watch_Hours: 5, favourite: true },
    { id: 3, title: 'Frieren: Beyond Journey’s End', genre: 'Fantasy', Watch_Hours: 8, favourite: false },
    { id: 4, title: 'Spy x Family', genre: 'Comedy', Watch_Hours: 6, favourite: false },
    { id: 5, title: 'Demon Slayer', genre: 'Action', Watch_Hours: 7, favourite: true },
    { id: 6, title: 'Jujutsu Kaisen', genre: 'Action', Watch_Hours: 9, favourite: false },
    { id: 7, title: 'Fullmetal Alchemist: Brotherhood', genre: 'Adventure', Watch_Hours: 12, favourite: false },
    { id: 8, title: 'Violet Evergarden', genre: 'Drama', Watch_Hours: 4, favourite: false },
    { id: 9, title: 'Mob Psycho 100', genre: 'Comedy', Watch_Hours: 6, favourite: false },
    { id: 10, title: 'Haikyu!!', genre: 'Sports', Watch_Hours: 10, favourite: false },
    { id: 11, title: 'The Apothecary Diaries', genre: 'Mystery', Watch_Hours: 7, favourite: false },
    { id: 12, title: 'One Punch Man', genre: 'Action', Watch_Hours: 5, favourite: false },
    { id: 13, title: 'Your Lie in April', genre: 'Romance', Watch_Hours: 5, favourite: false },
    { id: 14, title: 'Steins;Gate', genre: 'Science Fiction', Watch_Hours: 8, favourite: false }
    ];

//Define a route to render the anime details page
app.get('/anime', (req, res) => {
    res.render('animeList', { animeList });
});

app.get('/add', (req, res) => {
    res.render('addAnime');
});

// Add a new anime
app.post('/add', function(req, res) {
    //Retrieves the value of 'title', 'genre', 'Watch_Hours' sent from form request body
    const { title, genre, Watch_Hours } = req.body;
    // Assign a new ID to the new anime
    const id = animeList[animeList.length-1].id + 1;
    // Create a newAnime object
    const newAnime = { id, title, genre, Watch_Hours };
    // Add the new anime to the array
    animeList.push(newAnime);
    // redirect back to anime list page
    res.redirect('/anime');
});

//Define a route to render the edit anime page
app.get('/anime/:id/editAnime', (req, res) => {
    //capture value specified in the URL and store it in id variable
    const id = parseInt(req.params.id);
    //Find matching anime using id
    const animetoEdit = animeList.find(anime => anime.id === id);
    //render edit page
    res.render('editAnime', { anime: animetoEdit });
});

//edit anime info by ID
app.post('/anime/:id/editAnime', (req, res) => {
    // Destructure the 'title', 'genre' & 'Watch_Hours' properties of updated request body.
    const { title, genre, Watch_Hours } = req.body;
    // Capture the ID from the URL parameters
    const id = parseInt(req.params.id);

    // Create an object 'updatedAnime' containing the deconstructed attributes.
    const updatedAnime = { title, genre, Watch_Hours };

    // Iterate over each element in the 'animeList' array using the 'map' function.
    animeList = animeList.map(anime => {
        // Check if the ID of the current 'anime' matches the ID taken from the request.
        if (anime.id === id) {
          // If there's a match, return a new object overwriting the existing 'anime' properties with the updated ones.
          return { ...anime, ...updatedAnime };
        }
        // If there's no match, return the 'anime' object unchanged.
     return anime;
    });
    // Redirect the user back to the anime list ('/anime') after editing the anime information.
    res.redirect('/anime');
});

// Delete an anime by id
app.get('/anime/:id/delete', function(req, res) {
    const id = parseInt(req.params.id);

    // Filter out the deleted anime
    animeList = animeList.filter(anime => anime.id !== id);
    //Redirect back to anime list page after deleting the anime
    res.redirect('/anime')
});

// Toggle favourite status
app.get('/anime/:id/favourite/', (req, res) => {
    const id = parseInt(req.params.id);
    animeList = animeList.map(anime => {
        if (anime.id === id) {
            return {
                ...anime,
                favourite: !anime.favourite
            };
        }
        return anime;
    });
    res.redirect('/anime');
});

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`);
});