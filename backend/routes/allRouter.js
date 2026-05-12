// allRouter.js
const express = require("express")
const controller = require("../controllers/allController")
const router = express.Router()

router.post("/send", controller.sendMessageToAntrophic)

module.exports = router