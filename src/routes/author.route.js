const router = require("express").Router()
const authorController=require("./../controllers/author.controllers.js")
router.post(
    "/",
    authorController.addAuthor
)










module.exports = router