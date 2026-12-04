
const express = require("express");
const router = express.Router();

const { getOwnerDashboard } = require("../controllers/owncontroller");
const verifyToken = require("../middleware/authmiddleware");
const checkRole = require("../middleware/rolemiddleware");

router.get(
    "/dashboard",
    verifyToken,
    checkRole("STORE_OWNER"),
    getOwnerDashboard
);

module.exports = router;
