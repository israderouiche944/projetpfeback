const router = require("express").Router();
const {requireAuth}= require("../middleware/authmiddleware");
const { getProfile, updateProfile } = require("../controllers/utilisateurController");


router.get("/me", requireAuth, getProfile);
router.put("/update", requireAuth, updateProfile);

module.exports = router;
