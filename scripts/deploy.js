const hre = require("hardhat");
async function main() {
  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying contracts with the account:", deployer.address);

  const initialOwner = deployer.address;
 
  // Deploy the contract
  const PresaleToken = await hre.ethers.getContractFactory("Vobot");
  const presaleToken = await PresaleToken.deploy(
    initialOwner
  );

  await presaleToken.waitForDeployment();
  console.log(`Contract deployed to ${await presaleToken.getAddress()}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
