const provider = require("./data-provider.js");
const galleries = provider.galleries;

// Register the gallery API routes.
const setupGalleryRoutes = (app) => {

    // Return all galleries.
    app.get("/api/galleries", (req, resp) => {
        resp.json(galleries);
    });

    // Return galleries from the requested country.
    app.get("/api/galleries/:country", (req, resp) => {
        const country = req.params.country.toLowerCase();

        const matches = galleries.filter(gallery => {
            return gallery.GalleryCountry.toLowerCase() === country;
        });

        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json({
                message: "No galleries found for that country."
            });
        }
    });
};

module.exports = {
    setupGalleryRoutes
};