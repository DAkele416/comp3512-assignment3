const express = require("express");

// Create the Express application.
const app = express();

// Register routes from each module.
const artistRouter = require("./scripts/artist-router.js");
artistRouter.setupArtistRoutes(app);

const galleryRouter = require("./scripts/gallery-router.js");
galleryRouter.setupGalleryRoutes(app);

const paintingRouter = require("./scripts/painting-router.js");
paintingRouter.setupPaintingRoutes(app);

// Start the server.
let port = process.env.PORT || 8080;

app.listen(port, () => {
    console.log("Server running at port= " + port);
});