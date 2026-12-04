
const express = require("express");
const router = express.Router();

const {
    getStores,
    addStore,
    getOwnerStores
} = require("../controllers/storecontroller");

const authMiddleware = require("../middleware/authmiddleware");
const checkRole = require("../middleware/rolemiddleware");

// All authenticated users can view stores
router.get(
    "/",
    authMiddleware,
    getStores
);

// Only Store Owners can view their assigned stores
router.get(
    "/owner",
    authMiddleware,
    checkRole("STORE_OWNER"),
    getOwnerStores
);

// Only Admin can add stores
router.post(
    "/",
    authMiddleware,
    checkRole("ADMIN"),
    addStore
);

module.exports = router;
