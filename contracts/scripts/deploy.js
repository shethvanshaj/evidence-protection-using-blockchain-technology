async function main() {
  const Evidence = await ethers.getContractFactory("EvidenceRegistry");
  const evidence = await Evidence.deploy();
  await evidence.deployed();
  console.log("EvidenceRegistry deployed to:", evidence.address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
