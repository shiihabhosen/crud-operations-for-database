const Registration = require("../model/registrationModel");

let allUserController = async(req, res) => {
let alluser = await Registration.find({name: 'sabbir'});
res.send(alluser);
};

module.exports = allUserController