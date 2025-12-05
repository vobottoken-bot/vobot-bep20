import { expect } from "chai";
import { ethers } from "hardhat";

describe("Vobot", function () {
  it("Test contract", async function () {
    const ContractFactory = await ethers.getContractFactory("Vobot");

    const instance = await ContractFactory.deploy();
    await instance.waitForDeployment();

    expect(await instance.name()).to.equal("Security Net");
  });
});
