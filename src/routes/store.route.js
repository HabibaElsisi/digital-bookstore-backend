const router = require("express").Router()
const storeController=require("./../controllers/store.controllers.js")
router.get(
    "/:id/download-report",
    storeController.getReport
)











module.exports = router