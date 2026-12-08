const { Router } = require("express");
const certificate = require("../controllers/certificateController.js");
const { protect } = require("../middleware/auth.js");

const router = Router();

router.get(
    "/certificates/my",
    protect,
    certificate.getMyCertificates
);
router.post(
    "/certificates/generate",
    protect,
    certificate.generateCertificate
);
router.get(
    "/certificates/verify/:certificateId",
    certificate.verifyCertificate
);
router.get(
    "/certificates/:id",
    protect,
    certificate.getCertificateById
);

module.exports = { certificateRouter: router };
