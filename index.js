const pulumi = require("@pulumi/pulumi");
const random = require("@pulumi/random");

// Génère un mot de passe aléatoire
const pwd = new random.RandomPassword("classPwd", {
  length: 12,
  special: true,
});

// Génère un id court
const shortId = new random.RandomId("classId", {
  byteLength: 4,
});

// Exports — visibles après `pulumi up`
exports.password = pwd.result;
exports.userId = shortId.hex;