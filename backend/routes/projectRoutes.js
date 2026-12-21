
const express = require("express");
const router = express.Router();

const {
    addProject,
    getProjects,
    deleteProject,
    updateProject
} = require("../controllers/projectController");

router.post("/", addProject);
router.get("/", getProjects);
router.delete("/:id", deleteProject);
router.put("/:id", updateProject);

module.exports = router;
