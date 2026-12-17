const moviesData = [
  {
    "name": "Forrest Gump",
    "releasedate": "1994",
    "genre": "Drama",
    "rating": "9.4"
  },
  {
    "name": "Inception",
    "releasedate": "2010",
    "genre": "Sci-Fi",
    "rating": "9.5"
  },
  {
    "name": "The Matrix",
    "releasedate": "1999",
    "genre": "Sci-Fi",
    "rating": "9.9"
  },
  {
    "name": "Parasite",
    "releasedate": "2019",
    "genre": "K-Drama",
    "rating": "8.2"
  },
  {
    "name": "The Lion King",
    "releasedate": "1994",
    "genre": "Animation",
    "rating": "8.1"
  },
  {
    "name": "WALL-E",
    "releasedate": "2008",
    "genre": "Sci-Fi",
    "rating": "9.2"
  },
  {
    "name": "Metropolis",
    "releasedate": "1927",
    "genre": "Sci-Fi",
    "rating": "8.4"
  },
  {
    "name": "Taxi Driver",
    "releasedate": "1976",
    "genre": "Drama",
    "rating": "8.2"
  },
  {
    "name": "The Wolf of Wall Street",
    "releasedate": "2013",
    "genre": "Satire",
    "rating": "9.0"
  },
  {
    "name": "A Beautiful Mind",
    "releasedate": "2011",
    "genre": "Drama",
    "rating": "9.1"
  },
  {
    "name": "Catch Me If You Can",
    "releasedate": "2002",
    "genre": "Drama",
    "rating": "8.2"
  },
  {
    "name": "Ratatouille",
    "releasedate": "2007",
    "genre": "Animation",
    "rating": "9.3"
  },
  {
    "name": "The Animatrix",
    "releasedate": "2003",
    "genre": "Animation",
    "rating": "8.4"
  },
  {
    "name": "Passengers",
    "releasedate": "2016",
    "genre": "Sci-Fi",
    "rating": "8.0"
  },
  {
    "name": "Now You See Me",
    "releasedate": "2013",
    "genre": "Crime",
    "rating": "7.9"
  },
  {
    "name": "Lucy",
    "releasedate": "2014",
    "genre": "Sci-Fi",
    "rating": "8.0"
  },
  {
    "name": "The Hunger Games",
    "releasedate": "2012",
    "genre": "Sci-Fi",
    "rating": "8.1"
  },
  {
    "name": "Transcendence",
    "releasedate": "2014",
    "genre": "Sci-Fi",
    "rating": "8.2"
  },
  {
    "name": "Mr. & Mrs. Smith",
    "releasedate": "2005",
    "genre": "Crime",
    "rating": "7.0"
  },
  {
    "name": "The Matrix Ressurections",
    "releasedate": "2021",
    "genre": "Sci-Fi",
    "rating": "6.2"
  },
  {
    "name": "In Time",
    "releasedate": "2011",
    "genre": "Sci-Fi",
    "rating": "7.0"
  },
  {
    "name": "Ocean's Eleven",
    "releasedate": "2001",
    "genre": "Crime",
    "rating": "7.4"
  },
  {
    "name": "The Matrix Reloaded",
    "releasedate": "2003",
    "genre": "Sci-Fi",
    "rating": "8.2"
  },
  {
    "name": "The Matrix Revolutions",
    "releasedate": "2003",
    "genre": "Sci-Fi",
    "rating": "7.0"
  },
  {
    "name": "The Butterfly Effect",
    "releasedate": "2004",
    "genre": "Sci-Fi",
    "rating": "9.0"
  },
  {
    "name": "The Martian",
    "releasedate": "2015",
    "genre": "Sci-Fi",
    "rating": "9.2"
  },
  {
    "name": "Gravity",
    "releasedate": "2013",
    "genre": "Sci-Fi",
    "rating": "8.4"
  },
  {
    "name": "The Menu",
    "releasedate": "2022",
    "genre": "Horror",
    "rating": "8.0"
  },
  {
    "name": "Everything Everywhere All at Once",
    "releasedate": "2022",
    "genre": "Action",
    "rating": "9.1"
  },
  {
    "name": "Ghost in the Shell",
    "releasedate": "2017",
    "genre": "Sci-Fi",
    "rating": "8.2"
  },
  {
    "name": "G.O.R.A.",
    "releasedate": "2004",
    "genre": "Comedy",
    "rating": "8.5"
  },
  {
    "name": "A.R.O.G.",
    "releasedate": "2008",
    "genre": "Comedy",
    "rating": "8.4"
  },
  {
    "name": "Yah\u015fi Bat\u0131 - The Ottoman Cowboys",
    "releasedate": "2009",
    "genre": "Comedy",
    "rating": "8.6"
  },
  {
    "name": "Vizontele",
    "releasedate": "2001",
    "genre": "Comedy",
    "rating": "8.0"
  },
  {
    "name": "Hokkabaz",
    "releasedate": "2006",
    "genre": "Comedy",
    "rating": "8.0"
  },
  {
    "name": "Pek Yak\u0131nda",
    "releasedate": "2014",
    "genre": "Comedy",
    "rating": "8.0"
  },
  {
    "name": "The Man from Earth",
    "releasedate": "2007",
    "genre": "Drama",
    "rating": "9.0"
  },
  {
    "name": "Gattaca",
    "releasedate": "1997",
    "genre": "Sci-Fi",
    "rating": "8.4"
  },
  {
    "name": "Don't Look Up",
    "releasedate": "2021",
    "genre": "Sci-Fi",
    "rating": "7.2"
  },
  {
    "name": "World War Z",
    "releasedate": "2013",
    "genre": "Horror",
    "rating": "8.0"
  },
  {
    "name": "Contagion",
    "releasedate": "2011",
    "genre": "Drama",
    "rating": "7.0"
  },
  {
    "name": "Ad Astra",
    "releasedate": "2019",
    "genre": "Sci-Fi",
    "rating": "7.8"
  },
  {
    "name": "Otherlife",
    "releasedate": "2017",
    "genre": "Sci-Fi",
    "rating": "7.7"
  },
  {
    "name": "Koltuk Belas\u0131",
    "releasedate": "1990",
    "genre": "Comedy",
    "rating": "8.0"
  },
  {
    "name": "The Purge",
    "releasedate": "2013",
    "genre": "Horror",
    "rating": "7.0"
  },
  {
    "name": "Titanic",
    "releasedate": "1997",
    "genre": "Drama",
    "rating": "8.0"
  },
  {
    "name": "Total Recall",
    "releasedate": "2012",
    "genre": "Sci-Fi",
    "rating": "6.5"
  },
  {
    "name": "V for Vandetta",
    "releasedate": "2005",
    "genre": "Sci-Fi",
    "rating": "9.0"
  },
  {
    "name": "E.T. the Extra-Terrestrial",
    "releasedate": "1982",
    "genre": "Sci-Fi",
    "rating": "8.2"
  },
  {
    "name": "Charlie and the Chocolate Factory",
    "releasedate": "2005",
    "genre": "Comedy",
    "rating": "6.9"
  },
  {
    "name": "Back to the Future Part II",
    "releasedate": "1989",
    "genre": "Sci-Fi",
    "rating": "8.5"
  },
  {
    "name": "Arrival",
    "releasedate": "2016",
    "genre": "Sci-Fi",
    "rating": "5.9"
  },
  {
    "name": "Back to the Future Part III",
    "releasedate": "1990",
    "genre": "Sci-Fi",
    "rating": "8.5"
  },
  {
    "name": "Big Hero 6",
    "releasedate": "2014",
    "genre": "Super Hero",
    "rating": "7.2"
  },
  {
    "name": "Apollo 13",
    "releasedate": "1995",
    "genre": "Drama",
    "rating": "7.8"
  },
  {
    "name": "Tetris",
    "releasedate": "2023",
    "genre": "Drama",
    "rating": "8.0"
  },
  {
    "name": "Zodiac",
    "releasedate": "2007",
    "genre": "Crime",
    "rating": "8.3"
  },
  {
    "name": "2012",
    "releasedate": "2009",
    "genre": "Sci-Fi",
    "rating": "7.0"
  },
  {
    "name": "10 Cloverfield Lane",
    "releasedate": "2016",
    "genre": "Horror",
    "rating": "7.2"
  },
  {
    "name": "Primer",
    "releasedate": "2004",
    "genre": "Sci-Fi",
    "rating": "7.0"
  },
  {
    "name": "Sunshine",
    "releasedate": "2007",
    "genre": "Sci-Fi",
    "rating": "7.2"
  },
  {
    "name": "Pixels",
    "releasedate": "2015",
    "genre": "Fantasy",
    "rating": "6.3"
  },
  {
    "name": "Ted",
    "releasedate": "2012",
    "genre": "Comedy",
    "rating": "7.6"
  },
  {
    "name": "Cloudy with a Chance of Meatballs",
    "releasedate": "2009",
    "genre": "Animation",
    "rating": "7.5"
  },
  {
    "name": "Fantastic Mr. Fox",
    "releasedate": "2009",
    "genre": "Animation",
    "rating": "7.2"
  },
  {
    "name": "Rango",
    "releasedate": "2011",
    "genre": "Animation",
    "rating": "8.0"
  },
  {
    "name": "Shrek",
    "releasedate": "2001",
    "genre": "Animation",
    "rating": "8.2"
  },
  {
    "name": "Kung Fu Panda",
    "releasedate": "2008",
    "genre": "Animation",
    "rating": "8.0"
  },
  {
    "name": "Ice Age",
    "releasedate": "2002",
    "genre": "Animation",
    "rating": "8.0"
  },
  {
    "name": "Cars",
    "releasedate": "2006",
    "genre": "Animation",
    "rating": "7.5"
  },
  {
    "name": "Free Guy",
    "releasedate": "2021",
    "genre": "Super Hero",
    "rating": "8.1"
  },
  {
    "name": "The Green Mile",
    "releasedate": "1999",
    "genre": "Drama",
    "rating": "8.8"
  },
  {
    "name": "Ex Machina",
    "releasedate": "2014",
    "genre": "Sci-Fi",
    "rating": "8.0"
  },
  {
    "name": "The Man from Earth: Holocene",
    "releasedate": "2017",
    "genre": "Drama",
    "rating": "4.2"
  },
  {
    "name": "High Life",
    "releasedate": "2018",
    "genre": "Sci-Fi",
    "rating": "6.5"
  },
  {
    "name": "Rocky",
    "releasedate": "1976",
    "genre": "Drama",
    "rating": "8.2"
  },
  {
    "name": "The Silence of the Lambs",
    "releasedate": "1991",
    "genre": "Crime",
    "rating": "9.0"
  },
  {
    "name": "Full Metal Jacket",
    "releasedate": "1987",
    "genre": "Drama",
    "rating": "8.8"
  },
  {
    "name": "I Am Legend",
    "releasedate": "2007",
    "genre": "Sci-Fi",
    "rating": "7.6"
  },
  {
    "name": "The Dyatlov Pass Incident",
    "releasedate": "2013",
    "genre": "Horror",
    "rating": "5.8"
  },
  {
    "name": "The Maze Runner",
    "releasedate": "2014",
    "genre": "Sci-Fi",
    "rating": "7.0"
  },
  {
    "name": "Maze Runner: The Death Cure",
    "releasedate": "2018",
    "genre": "Sci-Fi",
    "rating": "6.0"
  },
  {
    "name": "Maze Runner: The Scorch Trials",
    "releasedate": "2015",
    "genre": "Sci-Fi",
    "rating": "6.0"
  },
  {
    "name": "The Prestige",
    "releasedate": "2006",
    "genre": "Sci-Fi",
    "rating": "9.0"
  },
  {
    "name": "Eternal Sunshine of the Spotless Mind",
    "releasedate": "2004",
    "genre": "Drama",
    "rating": "9.8"
  },
  {
    "name": "Pleasure",
    "releasedate": "2021",
    "genre": "Drama",
    "rating": "6.2"
  },
  {
    "name": "Psycho",
    "releasedate": "1960",
    "genre": "Horror",
    "rating": "8.6"
  },
  {
    "name": "The Big Short",
    "releasedate": "2015",
    "genre": "Drama",
    "rating": "8.2"
  },
  {
    "name": "Run Lola Run",
    "releasedate": "1998",
    "genre": "Action",
    "rating": "8.0"
  },
  {
    "name": "American Psycho",
    "releasedate": "2000",
    "genre": "Crime",
    "rating": "8.4"
  },
  {
    "name": "Minority Report",
    "releasedate": "2002",
    "genre": "Sci-Fi",
    "rating": "9.4"
  },
  {
    "name": "Once Upon a Time in... Hollywood",
    "releasedate": "2019",
    "genre": "Drama",
    "rating": "6.2"
  },
  {
    "name": "Fury",
    "releasedate": "2014",
    "genre": "Drama",
    "rating": "7.8"
  },
  {
    "name": "Kein System ist sicher",
    "releasedate": "2014",
    "genre": "Crime",
    "rating": "8.2"
  },
  {
    "name": "The Number 23",
    "releasedate": "2007",
    "genre": "Mystery",
    "rating": "9.0"
  },
  {
    "name": "Pulp Fiction",
    "releasedate": "1994",
    "genre": "Crime",
    "rating": "9.2"
  },
  {
    "name": "Un Homme de t\u00eates",
    "releasedate": "1898",
    "genre": "Comedy",
    "rating": "8.2"
  },
  {
    "name": "L'arroseur arros\u00e9",
    "releasedate": "1895",
    "genre": "Comedy",
    "rating": "7.0"
  },
  {
    "name": "Sallie Gardnet at a Gallop",
    "releasedate": "1878",
    "genre": "Documentary",
    "rating": "8.4"
  },
  {
    "name": "Le manoir du diable",
    "releasedate": "1896",
    "genre": "Drama",
    "rating": "7.0"
  },
  {
    "name": "La lune \u00e0 un m\u00e8tre",
    "releasedate": "1898",
    "genre": "Sci-Fi",
    "rating": "8.4"
  },
  {
    "name": "L'arriv\u00e9e d'un train \u00e0 La Ciotat",
    "releasedate": "1896",
    "genre": "Documentary",
    "rating": "8.2"
  },
  {
    "name": "Roundhay Garden Scene",
    "releasedate": "1888",
    "genre": "Documentary",
    "rating": "8.0"
  },
  {
    "name": "Pauvre Pierrot",
    "releasedate": "1892",
    "genre": "Animation",
    "rating": "7.0"
  },
  {
    "name": "Blacksmith Scene",
    "releasedate": "1893",
    "genre": "Short",
    "rating": "6.5"
  },
  {
    "name": "Falling Cat",
    "releasedate": "1894",
    "genre": "Short",
    "rating": "10"
  },
  {
    "name": "La Charcuterie m\u00e9canique",
    "releasedate": "1895",
    "genre": "Sci-Fi",
    "rating": "7.0"
  },
  {
    "name": "La sortie de l'usine Lumi\u00e8re \u00e0 Lyon",
    "releasedate": "1895",
    "genre": "Documentary",
    "rating": "8.0"
  },
  {
    "name": "The Execution of Mary, Queen of Scots",
    "releasedate": "1895",
    "genre": "Short",
    "rating": "7.0"
  },
  {
    "name": "D\u00e9molition d'un mur",
    "releasedate": "1896",
    "genre": "Documentary",
    "rating": "7.0"
  },
  {
    "name": "The Kiss",
    "releasedate": "1896",
    "genre": "Short",
    "rating": "7.0"
  },
  {
    "name": "Panorama du grand Canal pris d'un bateau",
    "releasedate": "1896",
    "genre": "Documentary",
    "rating": "8.0"
  },
  {
    "name": "Apr\u00e8s le bal",
    "releasedate": "1897",
    "genre": "Short",
    "rating": "6.2"
  },
  {
    "name": "Santa Claus",
    "releasedate": "1898",
    "genre": "Short",
    "rating": "7.0"
  },
  {
    "name": "La Tentation de Saint-Antoine",
    "releasedate": "1898",
    "genre": "Short",
    "rating": "7.0"
  },
  {
    "name": "Carmencita",
    "releasedate": "1894",
    "genre": "Documentary",
    "rating": "7.0"
  },
  {
    "name": "Les cartes vivantes",
    "releasedate": "1905",
    "genre": "Short",
    "rating": "7.0"
  },
  {
    "name": "Une partie de cartes",
    "releasedate": "1896",
    "genre": "Short",
    "rating": "7.0"
  },
  {
    "name": "Le ch\u00e2teau hant\u00e9",
    "releasedate": "1897",
    "genre": "Short",
    "rating": "7.0"
  },
  {
    "name": "L'homme \u00e0 la t\u00eate en caoutchouc",
    "releasedate": "1901",
    "genre": "Short",
    "rating": "8.0"
  },
  {
    "name": "The Burning Stable",
    "releasedate": "1896",
    "genre": "Short",
    "rating": "7.0"
  },
  {
    "name": "Bicycliste",
    "releasedate": "1896",
    "genre": "Documentary",
    "rating": "8.0"
  },
  {
    "name": "Chinese Laundry Scene",
    "releasedate": "1894",
    "genre": "Short",
    "rating": "7.0"
  },
  {
    "name": "Chapeaux \u00e0 transformations",
    "releasedate": "1895",
    "genre": "Short",
    "rating": "8.0"
  },
  {
    "name": "Place des Cordeliers \u00e0 Lyon",
    "releasedate": "1895",
    "genre": "Documentary",
    "rating": "7.0"
  },
  {
    "name": "Le D\u00e9barquement du congr\u00e8s de photographie \u00e0 Lyon",
    "releasedate": "1895",
    "genre": "Documentary",
    "rating": "7.0"
  },
  {
    "name": "Annabelle Serpentine Dance",
    "releasedate": "1895",
    "genre": "Documentary",
    "rating": "7.0"
  },
  {
    "name": "Photographe",
    "releasedate": "1896",
    "genre": "Documentary",
    "rating": "7.0"
  },
  {
    "name": "The Derby",
    "releasedate": "1895",
    "genre": "Documentary",
    "rating": "7.0"
  },
  {
    "name": "Andalusian Dance",
    "releasedate": "1896",
    "genre": "Documentary",
    "rating": "7.0"
  },
  {
    "name": "Princess Ali",
    "releasedate": "1895",
    "genre": "Short",
    "rating": "7.0"
  },
  {
    "name": "Barque sortant du port",
    "releasedate": "1895",
    "genre": "Documentary",
    "rating": "7.0"
  },
  {
    "name": "Panoramic View of the Vegetable Market at Venice",
    "releasedate": "1898",
    "genre": "Short",
    "rating": "8.0"
  },
  {
    "name": "Girls Taking Time Checks",
    "releasedate": "1904",
    "genre": "Documentary",
    "rating": "8.0"
  },
  {
    "name": "View from an Engine Front: Barnstaple",
    "releasedate": "1898",
    "genre": "Documentary",
    "rating": "8.0"
  },
  {
    "name": "Les Quatre Cents Farces du diable",
    "releasedate": "1906",
    "genre": "Short",
    "rating": "9.0"
  },
  {
    "name": "Le voyage \u00e0 travers l'impossible",
    "releasedate": "1904",
    "genre": "Short",
    "rating": "8.0"
  },
  {
    "name": "Le voyage dans la lune",
    "releasedate": "1902",
    "genre": "Sci-Fi",
    "rating": "10"
  },
  {
    "name": "Modern Times Forever",
    "releasedate": "2011",
    "genre": "Documentary",
    "rating": "4.0"
  },
  {
    "name": "The Cure for Insomnia",
    "releasedate": "1987",
    "genre": "Documentary",
    "rating": "4.0"
  },
  {
    "name": "The Shawshank Redemption",
    "releasedate": "1994",
    "genre": "Drama",
    "rating": "10"
  },
  {
    "name": "The Dark Knight",
    "releasedate": "2008",
    "genre": "Super Hero",
    "rating": "10"
  },
  {
    "name": "12 Angry Men",
    "releasedate": "1957",
    "genre": "Drama",
    "rating": "10"
  },
  {
    "name": "Se7en",
    "releasedate": "1995",
    "genre": "Crime",
    "rating": "7.0"
  },
  {
    "name": "The Godfather",
    "releasedate": "1972",
    "genre": "Crime",
    "rating": "10"
  },
  {
    "name": "The Godfather Part II",
    "releasedate": "1974",
    "genre": "Crime",
    "rating": "10"
  },
  {
    "name": "The Godfather Part III",
    "releasedate": "1990",
    "genre": "Crime",
    "rating": "9.2"
  },
  {
    "name": "Modern Times",
    "releasedate": "1936",
    "genre": "Drama",
    "rating": "9.0"
  },
  {
    "name": "2001: A Space Odyssey",
    "releasedate": "1968",
    "genre": "Sci-Fi",
    "rating": "10"
  },
  {
    "name": "Jumanji",
    "releasedate": "1995",
    "genre": "Fantasy",
    "rating": "8.8"
  },
  {
    "name": "K\u00f4kaku kid\u00f4tai",
    "releasedate": "1995",
    "genre": "Sci-Fi",
    "rating": "9.2"
  },
  {
    "name": "Split",
    "releasedate": "2016",
    "genre": "Horror",
    "rating": "7.4"
  },
  {
    "name": "Black Mirror: Bandersnatch",
    "releasedate": "2018",
    "genre": "Sci-Fi",
    "rating": "5.0"
  },
  {
    "name": "Karakomik Filmler: Ka\u00e7amak",
    "releasedate": "2019",
    "genre": "Comedy",
    "rating": "7.2"
  },
  {
    "name": "Karakomik Filmler: 2 Arada",
    "releasedate": "2019",
    "genre": "Comedy",
    "rating": "7.4"
  },
  {
    "name": "Karakomik Filmler: Deli",
    "releasedate": "2020",
    "genre": "Comedy",
    "rating": "7.4"
  },
  {
    "name": "Karakomik Filmler: Emanet",
    "releasedate": "2020",
    "genre": "Comedy",
    "rating": "7.2"
  },
  {
    "name": "Ali Baba and the Seven Dwarfs",
    "releasedate": "2015",
    "genre": "Comedy",
    "rating": "6.8"
  },
  {
    "name": "Speak No Evil",
    "releasedate": "2022",
    "genre": "Horror",
    "rating": "7.7"
  },
  {
    "name": "Verdens verste menneske",
    "releasedate": "2021",
    "genre": "Drama",
    "rating": "7.4"
  },
  {
    "name": "The Purge: Anarchy",
    "releasedate": "2014",
    "genre": "Horror",
    "rating": "6.0"
  },
  {
    "name": "The First Purge",
    "releasedate": "2018",
    "genre": "Horror",
    "rating": "5.8"
  },
  {
    "name": "The Purge: Election Year",
    "releasedate": "2016",
    "genre": "Horror",
    "rating": "6.0"
  },
  {
    "name": "The Boss Baby",
    "releasedate": "2017",
    "genre": "Animation",
    "rating": "7.2"
  },
  {
    "name": "Spider-Man",
    "releasedate": "2002",
    "genre": "Super Hero",
    "rating": "7.4"
  },
  {
    "name": "Spider-Man 2",
    "releasedate": "2004",
    "genre": "Super Hero",
    "rating": "8.0"
  },
  {
    "name": "Spider-Man 3",
    "releasedate": "2007",
    "genre": "Super Hero",
    "rating": "8.2"
  },
  {
    "name": "Into the Wild",
    "releasedate": "2007",
    "genre": "Drama",
    "rating": "9.2"
  },
  {
    "name": "Moneyball",
    "releasedate": "2011",
    "genre": "Drama",
    "rating": "8.2"
  },
  {
    "name": "The Amazing Spider-Man",
    "releasedate": "2012",
    "genre": "Super Hero",
    "rating": "9.1"
  },
  {
    "name": "Venom",
    "releasedate": "2018",
    "genre": "Super Hero",
    "rating": "4.0"
  },
  {
    "name": "Jaws",
    "releasedate": "1975",
    "genre": "Horror",
    "rating": "6.2"
  },
  {
    "name": "Jaws 2",
    "releasedate": "1978",
    "genre": "Horror",
    "rating": "4.0"
  },
  {
    "name": "Jaws 3-D",
    "releasedate": "1983",
    "genre": "Horror",
    "rating": "3.5"
  },
  {
    "name": "Jaws: The Revenge",
    "releasedate": "1987",
    "genre": "Horror",
    "rating": "3.0"
  },
  {
    "name": "Cars 2",
    "releasedate": "2011",
    "genre": "Animation",
    "rating": "7.2"
  },
  {
    "name": "Cars 3",
    "releasedate": "2017",
    "genre": "Animation",
    "rating": "7.2"
  },
  {
    "name": "Jurassic Park",
    "releasedate": "1993",
    "genre": "Sci-Fi",
    "rating": "9.2"
  },
  {
    "name": "Dead Poets Society",
    "releasedate": "1989",
    "genre": "Drama",
    "rating": "9.4"
  },
  {
    "name": "The Amazing Spider-Man 2",
    "releasedate": "2014",
    "genre": "Super Hero",
    "rating": "8.4"
  },
  {
    "name": "3 Idiots",
    "releasedate": "2009",
    "genre": "Comedy",
    "rating": "8.0"
  },
  {
    "name": "Spider-Man: Homecoming",
    "releasedate": "2017",
    "genre": "Super Hero",
    "rating": "9.2"
  },
  {
    "name": "Spider-Man: Into the Spider-Verse",
    "releasedate": "2018",
    "genre": "Super Hero",
    "rating": "10"
  },
  {
    "name": "Spider-Man: Far from Home",
    "releasedate": "2019",
    "genre": "Super Hero",
    "rating": "8.4"
  },
  {
    "name": "Spider-Man: No Way Home",
    "releasedate": "2021",
    "genre": "Super Hero",
    "rating": "9.0"
  },
  {
    "name": "Orphan",
    "releasedate": "2009",
    "genre": "Horror",
    "rating": "7.6"
  },
  {
    "name": "Edge of Tomorrow",
    "releasedate": "2014",
    "genre": "Sci-Fi",
    "rating": "8.4"
  },
  {
    "name": "You Were Never Really Here",
    "releasedate": "2017",
    "genre": "Drama",
    "rating": "8.0"
  },
  {
    "name": "War of the Worlds",
    "releasedate": "2005",
    "genre": "Sci-Fi",
    "rating": "7.2"
  },
  {
    "name": "Life",
    "releasedate": "2017",
    "genre": "Sci-Fi",
    "rating": "8.3"
  },
  {
    "name": "Joker",
    "releasedate": "2019",
    "genre": "Super Hero",
    "rating": "9.0"
  },
  {
    "name": "Deadpool 2",
    "releasedate": "2018",
    "genre": "Super Hero",
    "rating": "5.6"
  },
  {
    "name": "RoboCop",
    "releasedate": "1987",
    "genre": "Sci-Fi",
    "rating": "8.0"
  },
  {
    "name": "RoboCop 2",
    "releasedate": "1990",
    "genre": "Sci-Fi",
    "rating": "4.5"
  },
  {
    "name": "RoboCop 3",
    "releasedate": "1993",
    "genre": "Sci-Fi",
    "rating": "3.5"
  },
  {
    "name": "RoboCop",
    "releasedate": "2014",
    "genre": "Sci-Fi",
    "rating": "5.6"
  },
  {
    "name": "Batman v Superman: Dawn of Justice",
    "releasedate": "2016",
    "genre": "Super Hero",
    "rating": "3.2"
  },
  {
    "name": "Up",
    "releasedate": "2009",
    "genre": "Animation",
    "rating": "7.5"
  },
  {
    "name": "Sala samob\u00f3jc\u00f3w",
    "releasedate": "2011",
    "genre": "Drama",
    "rating": "6.5"
  },
  {
    "name": "Sen to Chihiro no kamikakushi",
    "releasedate": "2001",
    "genre": "Animation",
    "rating": "10"
  },
  {
    "name": "Frozen",
    "releasedate": "2013",
    "genre": "Animation",
    "rating": "8.2"
  },
  {
    "name": "Apollo 11",
    "releasedate": "2019",
    "genre": "Documentary",
    "rating": "8.4"
  },
  {
    "name": "Tangled",
    "releasedate": "2010",
    "genre": "Animation",
    "rating": "8.2"
  },
  {
    "name": "Lilo & Stitch",
    "releasedate": "2002",
    "genre": "Animation",
    "rating": "8.4"
  },
  {
    "name": "Fight Club",
    "releasedate": "1999",
    "genre": "Crime",
    "rating": "10"
  },
  {
    "name": "American Psycho II: All American Girl",
    "releasedate": "2002",
    "genre": "Horror",
    "rating": "2.2"
  },
  {
    "name": "Super 8",
    "releasedate": "2011",
    "genre": "Sci-Fi",
    "rating": "6.4"
  },
  {
    "name": "The Sixth Sense",
    "releasedate": "1999",
    "genre": "Drama",
    "rating": "8.2"
  },
  {
    "name": "Z\u00fcb\u00fck",
    "releasedate": "1980",
    "genre": "Comedy",
    "rating": "9.2"
  },
  {
    "name": "Swimmer",
    "releasedate": "2012",
    "genre": "Short",
    "rating": "8.0"
  },
  {
    "name": "For the Birds",
    "releasedate": "2000",
    "genre": "Animation",
    "rating": "7.0"
  },
  {
    "name": "Six Men Getting Sick",
    "releasedate": "1967",
    "genre": "Horror",
    "rating": "8.2"
  },
  {
    "name": "Zootopia",
    "releasedate": "2016",
    "genre": "Animation",
    "rating": "9.0"
  },
  {
    "name": "American Beauty",
    "releasedate": "1999",
    "genre": "Drama",
    "rating": "9.2"
  },
  {
    "name": "Puss in Boots",
    "releasedate": "2011",
    "genre": "Animation",
    "rating": "6.4"
  },
  {
    "name": "K\u00f6t\u00fc \u00c7ocuk",
    "releasedate": "2017",
    "genre": "Romance",
    "rating": "1.1"
  },
  {
    "name": "Fifty Shades of Grey",
    "releasedate": "2015",
    "genre": "Drama",
    "rating": "2.5"
  },
  {
    "name": "Twilight",
    "releasedate": "2008",
    "genre": "Drama",
    "rating": "5.7"
  },
  {
    "name": "Identity",
    "releasedate": "2003",
    "genre": "Mystery",
    "rating": "8.3"
  },
  {
    "name": "Kutsal Damacana",
    "releasedate": "2007",
    "genre": "Comedy",
    "rating": "5.4"
  },
  {
    "name": "Kolpa\u00e7ino",
    "releasedate": "2009",
    "genre": "Comedy",
    "rating": "6.2"
  },
  {
    "name": "D\u00fcg\u00fcn Dernek",
    "releasedate": "2013",
    "genre": "Comedy",
    "rating": "3.4"
  },
  {
    "name": "Eyyvah Eyvah",
    "releasedate": "2010",
    "genre": "Comedy",
    "rating": "5.6"
  },
  {
    "name": "Back to the Future",
    "releasedate": "1985",
    "genre": "Sci-Fi",
    "rating": "8.8"
  },
  {
    "name": "The Abyss",
    "releasedate": "1989",
    "genre": "Sci-Fi",
    "rating": "8.4"
  },
  {
    "name": "Schachnovelle",
    "releasedate": "2021",
    "genre": "Drama",
    "rating": "8.7"
  },
  {
    "name": "Deadpool",
    "releasedate": "2016",
    "genre": "Super Hero",
    "rating": "8.5"
  },
  {
    "name": "Now You See Me 2",
    "releasedate": "2016",
    "genre": "Crime",
    "rating": "8.2"
  },
  {
    "name": "Vizontele Tuuba",
    "releasedate": "2003",
    "genre": "Comedy",
    "rating": "5.2"
  },
  {
    "name": "Arif V 216",
    "releasedate": "2018",
    "genre": "Comedy",
    "rating": "8.0"
  },
  {
    "name": "D\u00fcnyay\u0131 Kurtaran Adam'\u0131n O\u011flu",
    "releasedate": "2006",
    "genre": "Sci-Fi",
    "rating": "1.8"
  },
  {
    "name": "D\u00fcnyay\u0131 Kurtaran Adam",
    "releasedate": "1982",
    "genre": "Sci-Fi",
    "rating": "3.7"
  },
  {
    "name": "D@bbe",
    "releasedate": "2006",
    "genre": "Horror",
    "rating": "2.4"
  },
  {
    "name": "Sicc\u00een",
    "releasedate": "2014",
    "genre": "Horror",
    "rating": "2.3"
  },
  {
    "name": "Musallat",
    "releasedate": "2007",
    "genre": "Horror",
    "rating": "3.4"
  },
  {
    "name": "Kolpa\u00e7ino: Bomba",
    "releasedate": "2011",
    "genre": "Comedy",
    "rating": "4.0"
  },
  {
    "name": "Kutsal Damacana 2: Itmen",
    "releasedate": "2010",
    "genre": "Comedy",
    "rating": "2.2"
  },
  {
    "name": "Maskeli Be\u015fler: \u0130ntikam Pe\u015finde",
    "releasedate": "2005",
    "genre": "Comedy",
    "rating": "2.5"
  },
  {
    "name": "Maskeli Be\u015fler: Irak",
    "releasedate": "2007",
    "genre": "Comedy",
    "rating": "2.2"
  },
  {
    "name": "Celal ile Ceren",
    "releasedate": "2013",
    "genre": "Comedy",
    "rating": "3.7"
  },
  {
    "name": "Osman Pazarlama",
    "releasedate": "2016",
    "genre": "Comedy",
    "rating": "2.6"
  },
  {
    "name": "Recep \u0130vedik",
    "releasedate": "2008",
    "genre": "Comedy",
    "rating": "4.8"
  },
  {
    "name": "Recep Ivedik 2",
    "releasedate": "2009",
    "genre": "Comedy",
    "rating": "3.4"
  },
  {
    "name": "Recep Ivedik 3",
    "releasedate": "2010",
    "genre": "Comedy",
    "rating": "2.2"
  },
  {
    "name": "\u00c7\u0131lg\u0131n Dershane",
    "releasedate": "2007",
    "genre": "Comedy",
    "rating": "1.1"
  },
  {
    "name": "H\u00fck\u00fcmet Kad\u0131n",
    "releasedate": "2013",
    "genre": "Comedy",
    "rating": "6.8"
  },
  {
    "name": "Sa\u011f Salim",
    "releasedate": "2012",
    "genre": "Comedy",
    "rating": "3.4"
  },
  {
    "name": "\u00c7akallarla Dans",
    "releasedate": "2010",
    "genre": "Comedy",
    "rating": "3.2"
  },
  {
    "name": "H\u00fck\u00fcmet Kad\u0131n 2",
    "releasedate": "2013",
    "genre": "Comedy",
    "rating": "5.7"
  },
  {
    "name": "\u00c7alg\u0131 \u00c7engi",
    "releasedate": "2011",
    "genre": "Comedy",
    "rating": "4.5"
  },
  {
    "name": "Ay Lav Yu",
    "releasedate": "2010",
    "genre": "Comedy",
    "rating": "2.4"
  },
  {
    "name": "Eyyvah Eyvah 2",
    "releasedate": "2011",
    "genre": "Comedy",
    "rating": "5.8"
  },
  {
    "name": "Eyyvah Eyvah 3",
    "releasedate": "2014",
    "genre": "Comedy",
    "rating": "4.6"
  },
  {
    "name": "Captain America: The First Avenger",
    "releasedate": "2011",
    "genre": "Super Hero",
    "rating": "7.1"
  },
  {
    "name": "Thor",
    "releasedate": "2011",
    "genre": "Super Hero",
    "rating": "7.0"
  },
  {
    "name": "The Incredible Hulk",
    "releasedate": "2008",
    "genre": "Super Hero",
    "rating": "5.7"
  },
  {
    "name": "Iron Man",
    "releasedate": "2008",
    "genre": "Super Hero",
    "rating": "8.8"
  },
  {
    "name": "Iron Man 2",
    "releasedate": "2010",
    "genre": "Super Hero",
    "rating": "7.5"
  },
  {
    "name": "Yes Man",
    "releasedate": "2008",
    "genre": "Comedy",
    "rating": "6.8"
  },
  {
    "name": "The Avengers",
    "releasedate": "2012",
    "genre": "Super Hero",
    "rating": "8.4"
  },
  {
    "name": "Her Sey \u00c7ok G\u00fczel Olacak",
    "releasedate": "1998",
    "genre": "Drama",
    "rating": "7.5"
  },
  {
    "name": "Thor: The Dark World",
    "releasedate": "2013",
    "genre": "Super Hero",
    "rating": "6.4"
  },
  {
    "name": "Captain America: The Winter Soldier",
    "releasedate": "2014",
    "genre": "Super Hero",
    "rating": "8.6"
  },
  {
    "name": "Iron Man 3",
    "releasedate": "2013",
    "genre": "Super Hero",
    "rating": "7.3"
  },
  {
    "name": "Doctor Strange",
    "releasedate": "2016",
    "genre": "Super Hero",
    "rating": "8.2"
  },
  {
    "name": "Avengers: Age of Ultron",
    "releasedate": "2015",
    "genre": "Super Hero",
    "rating": "8.1"
  },
  {
    "name": "Finding Nemo",
    "releasedate": "2003",
    "genre": "Animation",
    "rating": "8.0"
  },
  {
    "name": "Finding Dory",
    "releasedate": "2016",
    "genre": "Animation",
    "rating": "6.5"
  },
  {
    "name": "Cloudy with a Chance of Meatballs 2",
    "releasedate": "2013",
    "genre": "Animation",
    "rating": "6.4"
  },
  {
    "name": "Bee Movie",
    "releasedate": "2007",
    "genre": "Animation",
    "rating": "7.4"
  },
  {
    "name": "Ice Age: The Meltdown",
    "releasedate": "2006",
    "genre": "Animation",
    "rating": "6.4"
  },
  {
    "name": "Ice Age: Dawn of the Dinosaurs",
    "releasedate": "2009",
    "genre": "Animation",
    "rating": "5.4"
  },
  {
    "name": "Over the Hedge",
    "releasedate": "2006",
    "genre": "Animation",
    "rating": "7.2"
  },
  {
    "name": "Super Mario Bros.",
    "releasedate": "1993",
    "genre": "Fantasy",
    "rating": "3.5"
  },
  {
    "name": "\u00c7ok Filim Hareketler Bunlar",
    "releasedate": "2010",
    "genre": "Comedy",
    "rating": "3.8"
  },
  {
    "name": "Paddington",
    "releasedate": "2014",
    "genre": "Comedy",
    "rating": "7.4"
  },
  {
    "name": "Paddington 2",
    "releasedate": "2017",
    "genre": "Comedy",
    "rating": "7.2"
  },
  {
    "name": "Happy Feet",
    "releasedate": "2006",
    "genre": "Comedy",
    "rating": "8.2"
  },
  {
    "name": "Ice Age: Collision Course",
    "releasedate": "2016",
    "genre": "Animation",
    "rating": "4.5"
  },
  {
    "name": "Ice Age: Continental Drift",
    "releasedate": "2012",
    "genre": "Animation",
    "rating": "6.4"
  },
  {
    "name": "The Ice Age Adventures of Buck Wild",
    "releasedate": "2022",
    "genre": "Animation",
    "rating": "3.2"
  },
  {
    "name": "Ghost Rider",
    "releasedate": "2007",
    "genre": "Super Hero",
    "rating": "5.2"
  },
  {
    "name": "Fantastic Four",
    "releasedate": "2015",
    "genre": "Super Hero",
    "rating": "4.1"
  },
  {
    "name": "Fantastic Four: Rise of the Silver Surfer",
    "releasedate": "2007",
    "genre": "Super Hero",
    "rating": "5.2"
  },
  {
    "name": "Hulk",
    "releasedate": "2003",
    "genre": "Super Hero",
    "rating": "4.0"
  },
  {
    "name": "Daredevil",
    "releasedate": "2003",
    "genre": "Super Hero",
    "rating": "4.2"
  },
  {
    "name": "Fantastic Four",
    "releasedate": "2005",
    "genre": "Super Hero",
    "rating": "4.3"
  },
  {
    "name": "Ghost Rider: Spirit of Vengeance",
    "releasedate": "2011",
    "genre": "Super Hero",
    "rating": "4.0"
  },
  {
    "name": "The Super Mario Bros. Movie",
    "releasedate": "2023",
    "genre": "Animation",
    "rating": "9.2"
  },
  {
    "name": "Avengers: Infinity War",
    "releasedate": "2018",
    "genre": "Super Hero",
    "rating": "10"
  },
  {
    "name": "Avengers: Endgame",
    "releasedate": "2019",
    "genre": "Super Hero",
    "rating": "10"
  },
  {
    "name": "Ender's Game",
    "releasedate": "2013",
    "genre": "Sci-Fi",
    "rating": "6.2"
  },
  {
    "name": "Zathura: A Space Adventure",
    "releasedate": "2005",
    "genre": "Sci-Fi",
    "rating": "6.1"
  },
  {
    "name": "Eternals",
    "releasedate": "2021",
    "genre": "Super Hero",
    "rating": "7.0"
  },
  {
    "name": "Antz",
    "releasedate": "1998",
    "genre": "Animation",
    "rating": "6.4"
  },
  {
    "name": "Ant-Man",
    "releasedate": "2015",
    "genre": "Super Hero",
    "rating": "7.2"
  },
  {
    "name": "A Bug's Life",
    "releasedate": "1998",
    "genre": "Animation",
    "rating": "7.0"
  },
  {
    "name": "Ant-Man and the Wasp",
    "releasedate": "2018",
    "genre": "Super Hero",
    "rating": "6.4"
  },
  {
    "name": "Ant-Man and the Wasp: Quantumania",
    "releasedate": "2023",
    "genre": "Super Hero",
    "rating": "5.5"
  },
  {
    "name": "Polizei",
    "releasedate": "1988",
    "genre": "Comedy",
    "rating": "6.4"
  },
  {
    "name": "Black Widow",
    "releasedate": "2021",
    "genre": "Super Hero",
    "rating": "5.7"
  },
  {
    "name": "Spider-Man: Across the Spider-Verse",
    "releasedate": "2023",
    "genre": "Super Hero",
    "rating": "10"
  },
  {
    "name": "Inside Out",
    "releasedate": "2015",
    "genre": "Animation",
    "rating": "8.2"
  },
  {
    "name": "Monsters, Inc.",
    "releasedate": "2001",
    "genre": "Animation",
    "rating": "7.3"
  },
  {
    "name": "Money Plane",
    "releasedate": "2020",
    "genre": "Action",
    "rating": "2.0"
  },
  {
    "name": "21",
    "releasedate": "2008",
    "genre": "Crime",
    "rating": "7.8"
  },
  {
    "name": "Scarface",
    "releasedate": "1983",
    "genre": "Crime",
    "rating": "8.6"
  },
  {
    "name": "Women Talking",
    "releasedate": "2022",
    "genre": "Drama",
    "rating": "9.2"
  },
  {
    "name": "A Quiet Place",
    "releasedate": "2018",
    "genre": "Horror",
    "rating": "8.2"
  },
  {
    "name": "Particle Fever",
    "releasedate": "2013",
    "genre": "Documentary",
    "rating": "9.0"
  },
  {
    "name": "Sarma\u015f\u0131k",
    "releasedate": "2015",
    "genre": "Drama",
    "rating": "6.9"
  },
  {
    "name": "The Truman Show",
    "releasedate": "1998",
    "genre": "Drama",
    "rating": "8.9"
  },
  {
    "name": "Schindler's List",
    "releasedate": "1993",
    "genre": "Drama",
    "rating": "10"
  },
  {
    "name": "The Pianist",
    "releasedate": "2002",
    "genre": "Drama",
    "rating": "9.5"
  },
  {
    "name": "Saving Private Ryan",
    "releasedate": "1998",
    "genre": "Drama",
    "rating": "9.4"
  },
  {
    "name": "One Flew Over the Cuckoo's Nest",
    "releasedate": "1975",
    "genre": "Drama",
    "rating": "8.6"
  },
  {
    "name": "Whiplash",
    "releasedate": "2014",
    "genre": "Drama",
    "rating": "10"
  },
  {
    "name": "The Dark Knight Rises",
    "releasedate": "2012",
    "genre": "Super Hero",
    "rating": "9.4"
  },
  {
    "name": "The Batman",
    "releasedate": "2022",
    "genre": "Super Hero",
    "rating": "9.6"
  },
  {
    "name": "Nacido en Gaza",
    "releasedate": "2014",
    "genre": "Documentary",
    "rating": "5.5"
  },
  {
    "name": "Requiem for a Dream",
    "releasedate": "2000",
    "genre": "Drama",
    "rating": "8.6"
  },
  {
    "name": "Le fabuleux destin d'Am\u00e9lie Poulain",
    "releasedate": "2001",
    "genre": "Romance",
    "rating": "8.9"
  },
  {
    "name": "Der Untergang",
    "releasedate": "2004",
    "genre": "Drama",
    "rating": "8.4"
  },
  {
    "name": "Good Will Hunting",
    "releasedate": "1997",
    "genre": "Drama",
    "rating": "7.6"
  },
  {
    "name": "Dogville",
    "releasedate": "2003",
    "genre": "Drama",
    "rating": "8.6"
  },
  {
    "name": "Manderlay",
    "releasedate": "2005",
    "genre": "Drama",
    "rating": "8.0"
  },
  {
    "name": "Do Not Disturb",
    "releasedate": "2023",
    "genre": "Drama",
    "rating": "7.6"
  },
  {
    "name": "The Grand Budapest Hotel",
    "releasedate": "2014",
    "genre": "Drama",
    "rating": "7.4"
  },
  {
    "name": "A Ghost Story",
    "releasedate": "2017",
    "genre": "Drama",
    "rating": "5.6"
  },
  {
    "name": "The Machinist",
    "releasedate": "2004",
    "genre": "Drama",
    "rating": "8.4"
  },
  {
    "name": "Get Out",
    "releasedate": "2017",
    "genre": "Horror",
    "rating": "9.2"
  },
  {
    "name": "The Departed",
    "releasedate": "2006",
    "genre": "Drama",
    "rating": "8.4"
  },
  {
    "name": "Shutter Island",
    "releasedate": "2010",
    "genre": "Mystery",
    "rating": "9.0"
  },
  {
    "name": "12 Years a Slave",
    "releasedate": "2013",
    "genre": "Drama",
    "rating": "10"
  },
  {
    "name": "Interview with the Vampire: The Vampire Chronicles",
    "releasedate": "1994",
    "genre": "Fantasy",
    "rating": "9.4"
  },
  {
    "name": "2010: The Year We Make Contact",
    "releasedate": "1984",
    "genre": "Sci-Fi",
    "rating": "7.6"
  },
  {
    "name": "Dunkirk",
    "releasedate": "2017",
    "genre": "Drama",
    "rating": "10"
  },
  {
    "name": "A Perfect Murder",
    "releasedate": "1998",
    "genre": "Crime",
    "rating": "7.4"
  },
  {
    "name": "Im Westen nichts Neues",
    "releasedate": "2022",
    "genre": "Drama",
    "rating": "7.2"
  },
  {
    "name": "The Social Network",
    "releasedate": "2010",
    "genre": "Drama",
    "rating": "7.4"
  },
  {
    "name": "1917",
    "releasedate": "2019",
    "genre": "Drama",
    "rating": "9.1"
  },
  {
    "name": "The Theory of Everything",
    "releasedate": "2014",
    "genre": "Documentary",
    "rating": "8.6"
  },
  {
    "name": "The Imitation Game",
    "releasedate": "2014",
    "genre": "Drama",
    "rating": "10"
  },
  {
    "name": "Tonari no Totoro",
    "releasedate": "1988",
    "genre": "Animation",
    "rating": "6.8"
  },
  {
    "name": "Toy Story",
    "releasedate": "1995",
    "genre": "Animation",
    "rating": "9.0"
  },
  {
    "name": "Moon",
    "releasedate": "2009",
    "genre": "Sci-Fi",
    "rating": "7.4"
  },
  {
    "name": "Toy Story 2",
    "releasedate": "1999",
    "genre": "Animation",
    "rating": "8.2"
  },
  {
    "name": "Snowpiercer",
    "releasedate": "2013",
    "genre": "Sci-Fi",
    "rating": "7.6"
  },
  {
    "name": "Toy Story 3",
    "releasedate": "2010",
    "genre": "Animation",
    "rating": "8.4"
  },
  {
    "name": "District 9",
    "releasedate": "2009",
    "genre": "Sci-Fi",
    "rating": "7.7"
  },
  {
    "name": "Life of Pi",
    "releasedate": "2012",
    "genre": "Fantasy",
    "rating": "9.0"
  },
  {
    "name": "Salinui chueok",
    "releasedate": "2003",
    "genre": "K-Drama",
    "rating": "8.4"
  },
  {
    "name": "127 Hours",
    "releasedate": "2010",
    "genre": "Drama",
    "rating": "8.0"
  },
  {
    "name": "Hidden Figures",
    "releasedate": "2016",
    "genre": "Drama",
    "rating": "9.1"
  },
  {
    "name": "The VVitch: A New-England Folktale",
    "releasedate": "2015",
    "genre": "Horror",
    "rating": "7.5"
  },
  {
    "name": "Elemental",
    "releasedate": "2023",
    "genre": "Animation",
    "rating": "7.4"
  },
  {
    "name": "Children of Men",
    "releasedate": "2006",
    "genre": "Sci-Fi",
    "rating": "4.2"
  },
  {
    "name": "Kung Fu Panda 2",
    "releasedate": "2011",
    "genre": "Animation",
    "rating": "7.6"
  },
  {
    "name": "Kung Fu Panda 3",
    "releasedate": "2016",
    "genre": "Animation",
    "rating": "8.3"
  },
  {
    "name": "The Road",
    "releasedate": "2009",
    "genre": "Drama",
    "rating": "5.4"
  },
  {
    "name": "Event Horizon",
    "releasedate": "1997",
    "genre": "Sci-Fi",
    "rating": "5.6"
  },
  {
    "name": "Oppenheimer",
    "releasedate": "2023",
    "genre": "Drama",
    "rating": "10"
  },
  {
    "name": "Barbie",
    "releasedate": "2023",
    "genre": "Comedy",
    "rating": "6.7"
  },
  {
    "name": "The Social Dilemma",
    "releasedate": "2020",
    "genre": "Drama",
    "rating": "9.0"
  },
  {
    "name": "Screened Out",
    "releasedate": "2020",
    "genre": "Documentary",
    "rating": "6.5"
  },
  {
    "name": "Ricky Gervais Live 2: Politics",
    "releasedate": "2004",
    "genre": "Stand-Up",
    "rating": "6.8"
  },
  {
    "name": "No Country for Old Men",
    "releasedate": "2007",
    "genre": "Drama",
    "rating": "8.4"
  },
  {
    "name": "Green Book",
    "releasedate": "2018",
    "genre": "Drama",
    "rating": "9.4"
  },
  {
    "name": "Intouchables",
    "releasedate": "2011",
    "genre": "Drama",
    "rating": "8.2"
  },
  {
    "name": "Gone Girl",
    "releasedate": "2014",
    "genre": "Drama",
    "rating": "8.0"
  },
  {
    "name": "Inglourious Basterds",
    "releasedate": "2009",
    "genre": "Drama",
    "rating": "10"
  },
  {
    "name": "Hotel Rwanda",
    "releasedate": "2004",
    "genre": "Drama",
    "rating": "9.2"
  },
  {
    "name": "Dr. Strangelove or: How I Learned to Stop Worrying and Love the Bomb",
    "releasedate": "1964",
    "genre": "Comedy",
    "rating": "8.6"
  },
  {
    "name": "Cast Away",
    "releasedate": "2000",
    "genre": "Drama",
    "rating": "5.8"
  },
  {
    "name": "The Curious Case of Benjamin Button",
    "releasedate": "2008",
    "genre": "Drama",
    "rating": "8.3"
  },
  {
    "name": "Three Thousand Years of Longing",
    "releasedate": "2022",
    "genre": "Drama",
    "rating": "8.0"
  },
  {
    "name": "First Man",
    "releasedate": "2018",
    "genre": "Drama",
    "rating": "7.2"
  },
  {
    "name": "Operation Avalanche",
    "releasedate": "2016",
    "genre": "Drama",
    "rating": "6.0"
  },
  {
    "name": "Poor Things",
    "releasedate": "2023",
    "genre": "Drama",
    "rating": "8.0"
  },
  {
    "name": "Pinokkio. Pravdivaya istoriya",
    "releasedate": "2021",
    "genre": "Animation",
    "rating": "2.1"
  },
  {
    "name": "Killers of the Flower Moon",
    "releasedate": "2023",
    "genre": "Crime",
    "rating": "8.2"
  },
  {
    "name": "Oldeuboi",
    "releasedate": "2003",
    "genre": "K-Drama",
    "rating": "8.6"
  },
  {
    "name": "Apollo 18",
    "releasedate": "2011",
    "genre": "Horror",
    "rating": "4.2"
  },
  {
    "name": "American History X",
    "releasedate": "1998",
    "genre": "Drama",
    "rating": "8.0"
  },
  {
    "name": "Top Gun: Maverick",
    "releasedate": "2022",
    "genre": "Drama",
    "rating": "9.2"
  },
  {
    "name": "Ford v Ferrari",
    "releasedate": "2019",
    "genre": "Sports",
    "rating": "8.3"
  },
  {
    "name": "Drive",
    "releasedate": "2011",
    "genre": "Drama",
    "rating": "7.2"
  },
  {
    "name": "Memento",
    "releasedate": "2000",
    "genre": "Mystery",
    "rating": "9.2"
  },
  {
    "name": "A Man Called Otto",
    "releasedate": "2022",
    "genre": "Drama",
    "rating": "9.0"
  },
  {
    "name": "Kung Fu Panda 4",
    "releasedate": "2024",
    "genre": "Animation",
    "rating": "5.5"
  },
  {
    "name": "Share?",
    "releasedate": "2023",
    "genre": "Sci-Fi",
    "rating": "4.3"
  },
  {
    "name": "Interstellar",
    "releasedate": "2014",
    "genre": "Sci-Fi",
    "rating": "9.4"
  },
  {
    "name": "The Butterfly Effect 2",
    "releasedate": "2006",
    "genre": "Sci-Fi",
    "rating": "2.4"
  },
  {
    "name": "The Butterfly Effect 3: Revelations",
    "releasedate": "2009",
    "genre": "Sci-Fi",
    "rating": "4.3"
  },
  {
    "name": "Donnie Darko",
    "releasedate": "2001",
    "genre": "Mystery",
    "rating": "8.2"
  },
  {
    "name": "Civil War",
    "releasedate": "2024",
    "genre": "Drama",
    "rating": "4.2"
  },
  {
    "name": "Relatos salvajes",
    "releasedate": "2014",
    "genre": "Drama",
    "rating": "8.3"
  },
  {
    "name": "Das Leben der Anderen",
    "releasedate": "2006",
    "genre": "Drama",
    "rating": "8.6"
  },
  {
    "name": "Eyes Wide Shut",
    "releasedate": "1999",
    "genre": "Mystery",
    "rating": "8.2"
  },
  {
    "name": "Kimi no na wa.",
    "releasedate": "2016",
    "genre": "Animation",
    "rating": "7.4"
  },
  {
    "name": "Her",
    "releasedate": "2013",
    "genre": "Sci-Fi",
    "rating": "5.8"
  },
  {
    "name": "Dark City",
    "releasedate": "1998",
    "genre": "Sci-Fi",
    "rating": "8.0"
  },
  {
    "name": "Batman Begins",
    "releasedate": "2005",
    "genre": "Super Hero",
    "rating": "9.2"
  },
  {
    "name": "How to Train Your Dragon",
    "releasedate": "2010",
    "genre": "Animation",
    "rating": "9.0"
  },
  {
    "name": "How to Train Your Dragon 2",
    "releasedate": "2014",
    "genre": "Animation",
    "rating": "5.7"
  },
  {
    "name": "How to Train Your Dragon: The Hidden World",
    "releasedate": "2019",
    "genre": "Animation",
    "rating": "5.2"
  },
  {
    "name": "The Neighbors' Window",
    "releasedate": "2019",
    "genre": "Short",
    "rating": "7.0"
  },
  {
    "name": "Regular Show: The Movie",
    "releasedate": "2015",
    "genre": "Animation",
    "rating": "6.5"
  },
  {
    "name": "Biraz Daha",
    "releasedate": "2023",
    "genre": "Stand-Up",
    "rating": "8.0"
  },
  {
    "name": "Yerli ve Kirli",
    "releasedate": "2022",
    "genre": "Stand-Up",
    "rating": "8.0"
  },
  {
    "name": "Star Wars: Episode IV - A New Hope",
    "releasedate": "1977",
    "genre": "Sci-Fi",
    "rating": "9.2"
  },
  {
    "name": "Star Wars: Episode V - The Empire Strikes Back",
    "releasedate": "1980",
    "genre": "Sci-Fi",
    "rating": "9.0"
  },
  {
    "name": "Star Wars: Episode VI - Return of the Jedi",
    "releasedate": "1983",
    "genre": "Sci-Fi",
    "rating": "9.2"
  },
  {
    "name": "Star Wars: Episode I - The Phantom Menace",
    "releasedate": "1999",
    "genre": "Sci-Fi",
    "rating": "8.2"
  },
  {
    "name": "Star Wars: Episode II - Attack of the Clones",
    "releasedate": "2002",
    "genre": "Sci-Fi",
    "rating": "8.4"
  },
  {
    "name": "Star Wars: Episode III - Revenge of the Sith",
    "releasedate": "2005",
    "genre": "Sci-Fi",
    "rating": "8.6"
  },
  {
    "name": "Rogue One: A Star Wars Story",
    "releasedate": "2016",
    "genre": "Sci-Fi",
    "rating": "8.0"
  },
  {
    "name": "Star Wars: Episode VII - The Force Awakens",
    "releasedate": "2015",
    "genre": "Sci-Fi",
    "rating": "7.0"
  },
  {
    "name": "Star Wars: Episode VIII - The Last Jedi",
    "releasedate": "2017",
    "genre": "Sci-Fi",
    "rating": "6.5"
  },
  {
    "name": "Solo: A Star Wars Story",
    "releasedate": "2018",
    "genre": "Sci-Fi",
    "rating": "8.2"
  },
  {
    "name": "Star Wars: Episode IX - The Rise of Skywalker",
    "releasedate": "2019",
    "genre": "Sci-Fi",
    "rating": "5.7"
  },
  {
    "name": "Star Wars: The Clone Wars",
    "releasedate": "2008",
    "genre": "Sci-Fi",
    "rating": "6.5"
  },
  {
    "name": "Casino",
    "releasedate": "1995",
    "genre": "Crime",
    "rating": "9.0"
  },
  {
    "name": "Promising Young Woman",
    "releasedate": "2020",
    "genre": "Crime",
    "rating": "7.6"
  },
  {
    "name": "Deadpool & Wolverine",
    "releasedate": "2024",
    "genre": "Super Hero",
    "rating": "5.8"
  },
  {
    "name": "BlacKkKlansman",
    "releasedate": "2018",
    "genre": "Crime",
    "rating": "5.8"
  },
  {
    "name": "Joker: Folie \u00e0 Deux",
    "releasedate": "2024",
    "genre": "Super Hero",
    "rating": "6.5"
  },
  {
    "name": "The Breakfast Club",
    "releasedate": "1985",
    "genre": "Drama",
    "rating": "7.4"
  },
  {
    "name": "The Zone of Interest",
    "releasedate": "2023",
    "genre": "Drama",
    "rating": "9.2"
  },
  {
    "name": "Nymphomaniac: Vol. I",
    "releasedate": "2013",
    "genre": "Drama",
    "rating": "6.2"
  },
  {
    "name": "Nymphomaniac: Vol. II",
    "releasedate": "2013",
    "genre": "Drama",
    "rating": "6.0"
  },
  {
    "name": "Pawn Sacrifice",
    "releasedate": "2014",
    "genre": "Drama",
    "rating": "7.8"
  },
  {
    "name": "A Minecraft Movie",
    "releasedate": "2025",
    "genre": "Comedy",
    "rating": "3.5"
  },
  {
    "name": "Perfume: The Story of a Murderer",
    "releasedate": "2006",
    "genre": "Crime",
    "rating": "6.4"
  },
  {
    "name": "The Super Mario Galaxy Movie",
    "releasedate": "2026",
    "genre": "Animation",
    "rating": "8.5"
  },
  {
    "name": "Obsession",
    "releasedate": "2025",
    "genre": "Horror",
    "rating": "7.4"
  },
  {
    "name": "Snowden",
    "releasedate": "2016",
    "genre": "Drama",
    "rating": "8.8"
  },
  {
    "name": "The Devil Wears Prada 2",
    "releasedate": "2026",
    "genre": "Drama",
    "rating": "5.4"
  },
  {
    "name": "The Devil Wears Prada",
    "releasedate": "2006",
    "genre": "Drama",
    "rating": "7.0"
  },
  {
    "name": "Project Hail Mary",
    "releasedate": "2026",
    "genre": "Sci-Fi",
    "rating": "9.0"
  },
  {
    "name": "Slumdog Millionaire",
    "releasedate": "2008",
    "genre": "Drama",
    "rating": "8.0"
  },
  {
    "name": "Upgrade",
    "releasedate": "2018",
    "genre": "Sci-Fi",
    "rating": "7.4"
  },
  {
    "name": "The Cured",
    "releasedate": "2017",
    "genre": "Drama",
    "rating": "6.7"
  },
  {
    "name": "Conspiracy Theory",
    "releasedate": "1997",
    "genre": "Drama",
    "rating": "9.4"
  },
  {
    "name": "Chuck Nice: Just Smart Enough",
    "releasedate": "2025",
    "genre": "Stand-Up",
    "rating": "8.0"
  },
  {
    "name": "Tenet",
    "releasedate": "2020",
    "genre": "Sci-Fi",
    "rating": "9.0"
  },
  {
    "name": "Glass",
    "releasedate": "2019",
    "genre": "Super Hero",
    "rating": "5.4"
  },
  {
    "name": "Unbreakable",
    "releasedate": "2000",
    "genre": "Super Hero",
    "rating": "7.2"
  },
  {
    "name": "Next Floor",
    "releasedate": "2008",
    "genre": "Short",
    "rating": "6.8"
  },
  {
    "name": "El hoyo",
    "releasedate": "2019",
    "genre": "Sci-Fi",
    "rating": "5.2"
  },
  {
    "name": "Pok\u00e9mon: Detective Pikachu",
    "releasedate": "2019",
    "genre": "Animation",
    "rating": "7.4"
  },
  {
    "name": "Jimmy Carr: Natural Born Killer",
    "releasedate": "2024",
    "genre": "Stand-Up",
    "rating": "7.2"
  },
  {
    "name": "Ghost Town",
    "releasedate": "2008",
    "genre": "Comedy",
    "rating": "7.0"
  },
  {
    "name": "Hitman",
    "releasedate": "2007",
    "genre": "Crime",
    "rating": "5.0"
  },
  {
    "name": "Hitman Agent 47",
    "releasedate": "2015",
    "genre": "Crime",
    "rating": "4.2"
  },
  {
    "name": "Cem Y\u0131lmaz: Diamond Elite Platinum Plus",
    "releasedate": "2021",
    "genre": "Stand-Up",
    "rating": "9.0"
  },
  {
    "name": "Cem Y\u0131lmaz: Fundamentals",
    "releasedate": "2013",
    "genre": "Stand-Up",
    "rating": "9.2"
  },
  {
    "name": "Cem Y\u0131lmaz: CMYLMZ",
    "releasedate": "2008",
    "genre": "Stand-Up",
    "rating": "9.3"
  },
  {
    "name": "Cem Y\u0131lmaz: Bir Tat Bir Doku",
    "releasedate": "1999",
    "genre": "Stand-Up",
    "rating": "9.5"
  },
  {
    "name": "Tek Ki\u015filik Dev Kadro",
    "releasedate": "2005",
    "genre": "Stand-Up",
    "rating": "8.2"
  },
  {
    "name": "Tek Ki\u015filik Dev Kadro 2",
    "releasedate": "2011",
    "genre": "Stand-Up",
    "rating": "8.2"
  },
  {
    "name": "Jerry Seinfeld: 23 Hours to Kill",
    "releasedate": "2020",
    "genre": "Stand-Up",
    "rating": "8.0"
  },
  {
    "name": "Jerry Before Seinfeld",
    "releasedate": "2017",
    "genre": "Stand-Up",
    "rating": "7.0"
  },
  {
    "name": "Jerry Seinfeld: I'm Telling You for the Last Time",
    "releasedate": "1998",
    "genre": "Stand-Up",
    "rating": "7.4"
  },
  {
    "name": "Ricky Gervais: Armageddon",
    "releasedate": "2023",
    "genre": "Stand-Up",
    "rating": "8.4"
  },
  {
    "name": "Ricky Gervais: SuperNature",
    "releasedate": "2022",
    "genre": "Stand-Up",
    "rating": "8.2"
  },
  {
    "name": "Ricky Gervais: Humanity",
    "releasedate": "2018",
    "genre": "Stand-Up",
    "rating": "8.0"
  },
  {
    "name": "Ricky Gervais: Animals",
    "releasedate": "2003",
    "genre": "Stand-Up",
    "rating": "7.6"
  },
  {
    "name": "Ricky Gervais: Out of England - The Stand-Up Special",
    "releasedate": "2008",
    "genre": "Stand-Up",
    "rating": "7.5"
  },
  {
    "name": "Ricky Gervais: Out of England - The Stand-Up Special 2",
    "releasedate": "2010",
    "genre": "Stand-Up",
    "rating": "7.9"
  },
  {
    "name": "Louis C.K.: Hilarious",
    "releasedate": "2010",
    "genre": "Stand-Up",
    "rating": "7.8"
  },
  {
    "name": "Louis C.K.: 2017",
    "releasedate": "2017",
    "genre": "Stand-Up",
    "rating": "8.0"
  },
  {
    "name": "Louis C.K.: Sorry",
    "releasedate": "2021",
    "genre": "Stand-Up",
    "rating": "8.2"
  },
  {
    "name": "Louis C.K.: Sincerely",
    "releasedate": "2020",
    "genre": "Stand-Up",
    "rating": "8.1"
  },
  {
    "name": "Louis C.K.: at the Dolby",
    "releasedate": "2023",
    "genre": "Stand-Up",
    "rating": "7.9"
  },
  {
    "name": "Cem Y\u0131lmaz: Bifo",
    "releasedate": "2011",
    "genre": "Stand-Up",
    "rating": "8.5"
  },
  {
    "name": "Ricky Gervais: Fame",
    "releasedate": "2007",
    "genre": "Stand-Up",
    "rating": "7.8"
  },
  {
    "name": "Ricky Gervais: Science",
    "releasedate": "2010",
    "genre": "Stand-Up",
    "rating": "7.7"
  },
  {
    "name": "\u00d6zg\u00fcr Turhan: Ayn\u0131s\u0131 '24",
    "releasedate": "2024",
    "genre": "Stand-Up",
    "rating": "8.0"
  },
  {
    "name": "Deniz Gokta\u015f: Selam Selam",
    "releasedate": "2023",
    "genre": "Stand-Up",
    "rating": "8.4"
  },
  {
    "name": "\u0130smail T\u00fcrk\u00fcsev: Hassas Bir D\u00f6nem",
    "releasedate": "2023",
    "genre": "Stand-Up",
    "rating": "7.2"
  },
  {
    "name": "Jimmy Carr: Funny Business",
    "releasedate": "2016",
    "genre": "Stand-Up",
    "rating": "7.2"
  },
  {
    "name": "Jimmy Carr: His Dark Material",
    "releasedate": "2021",
    "genre": "Stand-Up",
    "rating": "7.0"
  },
  {
    "name": "Jimmy Carr Destroys Art",
    "releasedate": "2022",
    "genre": "Stand-Up",
    "rating": "7.0"
  },
  {
    "name": "Dave Chappelle: The Closer",
    "releasedate": "2021",
    "genre": "Stand-Up",
    "rating": "8.7"
  },
  {
    "name": "Dave Chappelle: Equanimity",
    "releasedate": "2017",
    "genre": "Stand-Up",
    "rating": "8.6"
  },
  {
    "name": "Dave Chappelle: Sticks & Stones",
    "releasedate": "2019",
    "genre": "Stand-Up",
    "rating": "8.5"
  },
  {
    "name": "Dave Chappelle: The Dreamer",
    "releasedate": "2023",
    "genre": "Stand-Up",
    "rating": "8.5"
  },
  {
    "name": "Dave Chappelle: Killin' Them Softly",
    "releasedate": "2000",
    "genre": "Stand-Up",
    "rating": "8.7"
  },
  {
    "name": "Dave Chappelle: Live at the Hollywood Palladium",
    "releasedate": "2017",
    "genre": "Stand-Up",
    "rating": "7.5"
  },
  {
    "name": "Dave Chappelle: For What It's Worth",
    "releasedate": "2004",
    "genre": "Stand-Up",
    "rating": "8.2"
  },
  {
    "name": "Dave Chappelle: What's in a Name?",
    "releasedate": "2022",
    "genre": "Stand-Up",
    "rating": "7.0"
  },
  {
    "name": "Dave Chappelle: Deep in the Heart of Texas",
    "releasedate": "2017",
    "genre": "Stand-Up",
    "rating": "7.4"
  },
  {
    "name": "Bill Burr: Paper Tiger",
    "releasedate": "2019",
    "genre": "Stand-Up",
    "rating": "7.2"
  },
  {
    "name": "Cem Y\u0131lmaz: CMXXIV",
    "releasedate": "2025",
    "genre": "Stand-Up",
    "rating": "9.0"
  },
  {
    "name": "Ricky Gervais: Mortality",
    "releasedate": "2025",
    "genre": "Stand-Up",
    "rating": "8.2"
  },
  {
    "name": "Deniz G\u00f6kta\u015f: \u00d6l\u00fc Deniz",
    "releasedate": "2026",
    "genre": "Stand-Up",
    "rating": "8.6"
  },
  {
    "name": "Sharknado",
    "releasedate": "2013",
    "genre": "Horror",
    "rating": "2.4"
  },
  {
    "name": "Seven Up!",
    "releasedate": "1984",
    "genre": "Documentary",
    "rating": "8.0"
  },
  {
    "name": "7 Plus Seven",
    "releasedate": "1970",
    "genre": "Documentary",
    "rating": "8.0"
  },
  {
    "name": "21 Up",
    "releasedate": "1977",
    "genre": "Documentary",
    "rating": "8.0"
  },
  {
    "name": "Sharktopus",
    "releasedate": "2010",
    "genre": "Horror",
    "rating": "2.3"
  },
  {
    "name": "Ice Age: A Mammoth Christmas",
    "releasedate": "2011",
    "genre": "Animation",
    "rating": "6.4"
  },
  {
    "name": "Ice Age: The Great Egg-Scapade",
    "releasedate": "2016",
    "genre": "Animation",
    "rating": "4.5"
  },
  {
    "name": "Z\u0131p\u00e7\u0131kt\u0131",
    "releasedate": "1995",
    "genre": "Comedy",
    "rating": "4.5"
  },
  {
    "name": "Seinfeld: How It Began",
    "releasedate": "2004",
    "genre": "Documentary",
    "rating": "8.0"
  },
  {
    "name": "The Matrix Revisited",
    "releasedate": "2001",
    "genre": "Documentary",
    "rating": "8.0"
  },
  {
    "name": "Star Wars: The Ewok Adventure",
    "releasedate": "1984",
    "genre": "Sci-Fi",
    "rating": "6.5"
  },
  {
    "name": "Star Wars:  Ewoks - The Battle for Endor",
    "releasedate": "1985",
    "genre": "Sci-Fi",
    "rating": "6.4"
  },
  {
    "name": "Unedited Footage of a Bear",
    "releasedate": "2014",
    "genre": "Short",
    "rating": "8.4"
  },
  {
    "name": "Too Many Cooks",
    "releasedate": "2014",
    "genre": "Short",
    "rating": "7.5"
  },
  {
    "name": "This House Has People in It",
    "releasedate": "2016",
    "genre": "Short",
    "rating": "8.2"
  },
  {
    "name": "Ali Congun: \u015eehir Eliti",
    "releasedate": "2024",
    "genre": "Stand-Up",
    "rating": "7.7"
  },
  {
    "name": "The Great Train Robbery",
    "releasedate": "1903",
    "genre": "Short",
    "rating": "8.2"
  },
  {
    "name": "Paprika",
    "releasedate": "1999",
    "genre": "Animation",
    "rating": "8.5"
  }
];
