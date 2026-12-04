
const express = require("express");
const router = express.Router();

const { getAdminDashboard } = require("../controllers/admincontroller");

const verifyToken = require("../middleware/authmiddleware");
const checkRole = require("../middleware/rolemiddleware");

router.get(
    "/dashboard",
    verifyToken,
    checkRole("ADMIN"),
    getAdminDashboard
);

module.exports = router;
