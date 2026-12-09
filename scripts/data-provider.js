const fs = require("fs");
const path = require("path");

// Read the artists file and convert its text into an array.
const artistsPath = path.join(__dirname, "../data", "artists.json");
const artistsData = fs.readFileSync(artistsPath, "utf8");
const artists = JSON.parse(artistsData);

// Read the galleries file and convert its text into an array.
const galleriesPath = path.join(__dirname, "../data", "galleries.json");
const galleriesData = fs.readFileSync(galleriesPath, "utf8");
const galleries = JSON.parse(galleriesData);

// Read the paintings file and convert its text into an array.
const paintingsPath = path.join(__dirname, "../data", "paintings-nested.json");
const paintingsData = fs.readFileSync(paintingsPath, "utf8");
const paintings = JSON.parse(paintingsData);

module.exports = {
    artists,
    galleries,
    paintings
};