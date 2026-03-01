const userDetate = require("../model/registrationModel");

let userDelateController = async(req, res) => {
    let {id } = req.params;
    await userDetate.findByIdAndDelete(id);
    res.send('User Delate Successfully');
}

module.exports = userDelateController;