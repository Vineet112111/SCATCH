const mongoose=require('mongoose');
const config = require("config");

const dbgr = require("debug")("development:mongoose");


// ${config.get("MONGODB_URI")} ye

// MongoDB ka URL uthata hai config file se
// config/default.json ,production.json ya development.json me value hoti hai
// NODE_ENV ke according file choose hoti hai
// Code me MongoDB connect ho jata hai

mongoose
.connect(`${config.get("MONGODB_URI")}/scatch`)  
.then(function(){
    dbgr("connected"); //to print(enable it) it run commond in terminal (set DEBUG = development:*)
    // To remove (set DEBUG = ........ )  ab nhi print hoga
    // it not like console.log that alwaysshow message in console
})
.catch(function(err){
    // 
    dbgr("error in mongoose connection", err);
})

module.exports = mongoose.connection;