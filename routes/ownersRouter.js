const express = require('express');
const router = express.Router();
const ownerModel = require("../models/owner_model");

// router.get("/", function (req, res) {
//     res.send("hey its working owners");
// })

// Means when i am in develpoment mode then run this commond
// how to setup enviroment variable learn from Chat-Gpt
// pahilye hmko NODE_ENV variable set krna hoga
// then hm check krenge ki ye variable development mode me h ya nhi
// agr h to hm owner create krne ka route bnaenge
// taki sbse phle owner create ho jaye
// agr hm production mode me h to hm is route ko disable kr denge
// taki koi bhi naya owner create na kr ske

if (process.env.NODE_ENV === "development") {
    router.post("/create", async function (req, res) {
        let owners = await ownerModel.find();
        if (owners.length > 0) {
            return res
                .status(503)
                .send("You don't have permission to create a new owner");
        }
        let { fullname, email, password } = req.body;

        let createdowner = await ownerModel.create({
            fullname,
            email,
            password,
        })
        res.status(201).send(createdowner);
    })
}


router.get("/admin", function(req, res){
    let success = req.flash("success");
    res.render("createproducts", { success });
});



module.exports = router;