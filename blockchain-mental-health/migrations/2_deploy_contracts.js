const PatientAccessControl = artifacts.require("PatientAccessControl");

module.exports = function (deployer) {
  deployer.deploy(PatientAccessControl);
};
