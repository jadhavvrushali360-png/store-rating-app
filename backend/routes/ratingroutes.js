
const express = require("express");
const router = express.Router();

const {
    submitRating,
    getMyRatings
} = require("../controllers/ratingcontroller");

const authMiddleware = require("../middleware/authmiddleware");
const checkRole = require("../middleware/rolemiddleware");

// Only normal users can submit ratings
router.post(
    "/",
    authMiddleware,
    checkRole("USER"),
    submitRating
);

// Only normal users can view their rating history
router.get(
    "/my-ratings",
    authMiddleware,
    checkRole("USER"),
    getMyRatings
);

module.exports = router;


