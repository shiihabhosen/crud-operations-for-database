const updateUser = require("../model/registrationModel");


let updateController = async (req, res) => {
  let { id } = req.params;
  let updata = await updateUser.findByIdAndUpdate(id, req.body, { new: true });

  
  res.send(updata);
};

module.exports = updateController;
