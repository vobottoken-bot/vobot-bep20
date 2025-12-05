require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: {
    version: "0.8.22",
    settings: {
      optimizer: {
        enabled: true,
        runs: 200,
      },
    },
  },
  networks: {
    localganache: {
      url: "HTTP://127.0.0.1:7545",
      accounts: [
        process.env.GANACHE_PRIVATE_KEY
      ],
    },
    bsctestnet: {
      url: "https://bsc-testnet.drpc.org",
      accounts: [
        process.env.BEC_PRIVATE_KEY
      ],
    },
    bsclivenet: {
      url: "https://bsc.drpc.org",
      accounts: [
        process.env.BEC_PRIVATE_KEY
      ],
    },
  },
  etherscan: {
    apiKey: process.env.BSCSCAN_API_KEY
  }
};
