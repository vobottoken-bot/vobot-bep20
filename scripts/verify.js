async function verify() {
  const initialOwner = "...";

  await hre.run("verify:verify", {
    address: contractAddress,
    constructorArguments: [
      initialOwner
    ],
  });
}

verify()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
