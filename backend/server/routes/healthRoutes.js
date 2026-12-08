const { Router } = require("express");

const router = Router();

router.get("/health", (req, res) =>
    res.json({
        status: "healthy",
        timestamp: new Date().toISOString(),
        platform: "StudyHub LMS"
    })
);

module.exports = { healthRouter: router };
