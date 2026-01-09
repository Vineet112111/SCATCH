const express = require("express");
const router = express.Router();
const upload = require("../config/multer-config");
const productModel = require("../models/product_model");

router.post("/create", upload.single("image"), async function(req, res){
    let { name, price, discount, bgcolor, panelcolor, textcolor } = req.body;

    try{
        let product = await productModel.create({
            image: {
            data: req.file.buffer,
            contentType: req.file.mimetype
            },
            name,
            price,
            discount,
            bgcolor,
            panelcolor,
            textcolor
        });
        
        // req.flash("success", "product created successfully.");
        // res.redirect("/owners/admin");
        res.send(product);
    }
    catch(err){
        res.send(err.message);
    }
});

module.exports = router;