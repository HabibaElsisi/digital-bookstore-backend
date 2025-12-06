const router = require("express").Router()
const upload = require("../middleware/multer.js")
const inventoryController=require("./../controllers/inventory.controllers.js")
router.post(
    "/upload",
    upload,
    inventoryController.uploadInventory
)










module.exports = router