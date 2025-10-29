require("@nomiclabs/hardhat-ethers");
module.exports = {
  solidity: "0.8.19",
  networks: {
    localhost: {
      url: "http://127.0.0.1:8545"
    },
    mumbai: {
      url: "https://rpc-mumbai.maticvigil.com", // replace with your RPC or use Infura/Alchemy
      accounts: [] // provide private key via env when deploying
    }
  }
};
