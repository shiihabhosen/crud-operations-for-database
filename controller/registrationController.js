const Registration = require("../model/registrationModel");

let registrationController = (req, res) => {
  const { name, email, password } = req.body;
  let user = new Registration({
    name,
    email,
    password,
  });
  user.save();
  res.send(user);
};

module.exports = registrationController;
