require("dotenv").config();
require("@nomiclabs/hardhat-ethers");

const ALCHEMY_RPC = process.env.BASE_RPC || "";
const PRIVATE_KEY = process.env.PRIVATE_KEY || "";

module.exports = {
  solidity: "0.8.20",
  networks: {
    base: {
      url: ALCHEMY_RPC,
      accounts: PRIVATE_KEY ? [PRIVATE_KEY] : []
    }
  }
};
