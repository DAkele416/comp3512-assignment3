const provider = require("./data-provider.js");
const artists = provider.artists;

// Register the artist API routes.
const setupArtistRoutes = (app) => {

    // Return all artists.
    app.get("/api/artists", (req, resp) => {
        resp.json(artists);
    });

    // Return artists from the requested country.
    app.get("/api/artists/:country", (req, resp) => {
        const country = req.params.country.toLowerCase();

        const matches = artists.filter(artist => {
            return artist.Nationality.toLowerCase() === country;
        });

        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json({ message: "No artists found for that country." });
        }
    });

    // Return artists whose lifespan fits within the supplied years.
    app.get("/api/artists/year/:country/:min/:max", (req, resp) => {
        const country = req.params.country.toLowerCase();
        const minYear = Number(req.params.min);
        const maxYear = Number(req.params.max);

        const matches = artists.filter(artist => {
            return artist.Nationality.toLowerCase() === country &&
                Number(artist.YearOfBirth) >= minYear &&
                Number(artist.YearOfDeath) <= maxYear;
        });

        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json({
                message: "No artists found for that country and year range."
            });
        }
    });
};

module.exports = {
    setupArtistRoutes
};