const { Router } = require("express");
const wishlist = require("../controllers/wishlistController.js");
const { protect } = require("../middleware/auth.js");

const router = Router();

router.get("/wishlist", protect, wishlist.getWishlist);
router.post(
    "/wishlist/toggle/:courseId",
    protect,
    wishlist.toggleWishlist
);

module.exports = { wishlistRouter: router };
