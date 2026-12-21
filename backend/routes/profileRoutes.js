
const express = require("express");
const router = express.Router();

const {
    addProfile,
    getProfile
} = require("../controllers/profileController");

router.post("/", addProfile);
router.get("/", getProfile);

module.exports = router;
