const router = require("express").Router()
const authorRoute=require("./../routes/author.route.js")
const inventoryRoute=require("./inventory.route.js")
const storeRoute=require("./store.route.js")

router.use("/author",authorRoute)
router.use("/inventory",inventoryRoute)
router.use("/store",storeRoute)

module.exports = router