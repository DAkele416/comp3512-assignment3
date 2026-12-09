const provider = require("./data-provider.js");
const paintings = provider.paintings;

// Register the painting API routes.
const setupPaintingRoutes = (app) => {
    // Return all paintings.
    app.get("/api/paintings", (req, resp) => {
        resp.json(paintings);
    });

    // Return the painting with the requested ID.
    app.get("/api/painting/:id", (req, resp) => {
        const id = Number(req.params.id);

        const matches = paintings.filter(painting => {
            return painting.paintingID === id;
        });

        if (matches.length > 0) {
            resp.json(matches[0]);
        } else {
            resp.json({ message: "No painting found with that ID." });
        }
    });

    // Return paintings from the requested gallery.
    app.get("/api/painting/gallery/:id", (req, resp) => {
        const id = Number(req.params.id);

        const matches = paintings.filter(painting => {
            return painting.gallery.galleryID === id;
        });

        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json({ message: "No paintings found for that gallery." });
        }
    });

    // Return paintings by the requested artist.
    app.get("/api/painting/artist/:id", (req, resp) => {
        const id = Number(req.params.id);

        const matches = paintings.filter(painting => {
            return painting.artist.artistID === id;
        });

        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json({ message: "No paintings found for that artist." });
        }
    });

    // Return paintings created within the supplied year range.
    app.get("/api/painting/year/:min/:max", (req, resp) => {
        const minYear = Number(req.params.min);
        const maxYear = Number(req.params.max);

        const matches = paintings.filter(painting => {
            return painting.yearOfWork >= minYear &&
                painting.yearOfWork <= maxYear;
        });

        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json({ message: "No paintings found for that year range." });
        }
    });

    // Return paintings whose titles contain the supplied text.
    app.get("/api/painting/title/:text", (req, resp) => {
        const text = req.params.text.toLowerCase();

        const matches = paintings.filter(painting => {
            return painting.title.toLowerCase().includes(text);
        });

        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json({ message: "No paintings found with that title text." });
        }
});

};

module.exports = {
    setupPaintingRoutes
};