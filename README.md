# COMP 3512 Assignment 3 — Art API

**Author:** Daniel Akele

A Node.js and Express API for retrieving artists, galleries, and paintings
from the supplied JSON datasets.

## Technologies

- Node.js
- Express
- JavaScript
- JSON
- Render hosting

## Features

- Retrieve all artists, galleries, or paintings.
- Find a painting by its ID.
- Filter paintings by gallery, artist, year range, or title.
- Filter artists by country and year range.
- Filter galleries by country.
- Return JSON messages when no matching data is found.
- Country and title searches are case insensitive.

## Running Locally

1. Download or clone this repository.
2. Open a terminal in the project folder.
3. Run `npm install`.
4. Run `npm start`.
5. Open http://localhost:8080/api/artists.

The server uses the host's PORT environment variable when available,
or port 8080 locally.

## Project Structure

- `art-api.js`: creates the Express app and starts the server.
- `scripts/data-provider.js`: reads and exports the JSON datasets.
- `scripts/artist-router.js`: registers artist routes.
- `scripts/gallery-router.js`: registers gallery routes.
- `scripts/painting-router.js`: registers painting routes.
- `data/`: contains the three supplied JSON datasets.

## API Behaviour

The API returns JSON. Searches with no matches return an object containing
a `message` property.

Painting year searches include both boundary years. Artist year searches
use birth year >= minimum and death year <= maximum.

The artist-year URL follows the assignment's example requests and marking
guide: `/api/artists/year/:country/:min/:max`.

The base URL has no homepage route. Use one of the API links below.
Free hosting may take some time to respond after inactivity.

## Required API Test Links

### Paintings

1. [All paintings](https://comp3512-assignment3.onrender.com/api/paintings)
2. [Painting 433](https://comp3512-assignment3.onrender.com/api/painting/433)
3. [Invalid painting ID: text](https://comp3512-assignment3.onrender.com/api/painting/sdfds)
4. [Nonexistent painting ID](https://comp3512-assignment3.onrender.com/api/painting/43374534856)
5. [Paintings in gallery 7](https://comp3512-assignment3.onrender.com/api/painting/gallery/7)
6. [Nonexistent gallery](https://comp3512-assignment3.onrender.com/api/painting/gallery/43374534856)
7. [Paintings by artist 106](https://comp3512-assignment3.onrender.com/api/painting/artist/106)
8. [Nonexistent artist](https://comp3512-assignment3.onrender.com/api/painting/artist/43374534856)
9. [Paintings from 1850–1900](https://comp3512-assignment3.onrender.com/api/painting/year/1850/1900)
10. [Reversed painting years](https://comp3512-assignment3.onrender.com/api/painting/year/1900/1850)
11. [Painting years with no matches](https://comp3512-assignment3.onrender.com/api/painting/year/2200/2400)
12. [Titles containing self](https://comp3512-assignment3.onrender.com/api/painting/title/self)
13. [Title search with no matches](https://comp3512-assignment3.onrender.com/api/painting/title/dfjkghdfkgh)

### Artists

14. [All artists](https://comp3512-assignment3.onrender.com/api/artists)
15. [Artists from the Netherlands](https://comp3512-assignment3.onrender.com/api/artists/Netherlands)
16. [Invalid artist country](https://comp3512-assignment3.onrender.com/api/artists/sdfjjsdf)
17. [French artists within 1800–1900](https://comp3512-assignment3.onrender.com/api/artists/year/France/1800/1900)
18. [Artist year search with invalid country](https://comp3512-assignment3.onrender.com/api/artists/year/dsfdskj/1800/1900)
19. [Reversed artist years](https://comp3512-assignment3.onrender.com/api/artists/year/France/1900/1700)

### Galleries

20. [All galleries](https://comp3512-assignment3.onrender.com/api/galleries)
21. [Galleries in France](https://comp3512-assignment3.onrender.com/api/galleries/france)
22. [Invalid gallery country](https://comp3512-assignment3.onrender.com/api/galleries/kcvhvxchbkcj)
