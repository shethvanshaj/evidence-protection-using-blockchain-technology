const { expect } = require('chai');
const { ethers } = require('hardhat');

describe("EvidenceRegistry", function () {
  it("registers and fetches evidence", async function () {
    const [owner] = await ethers.getSigners();
    const Evidence = await ethers.getContractFactory("EvidenceRegistry");
    const reg = await Evidence.deploy();
    await reg.deployed();

    const cid = "QmTestCID";
    const metadataHash = ethers.utils.keccak256(ethers.utils.toUtf8Bytes(JSON.stringify({uploader: owner.address})));
    await reg.registerEvidence(cid, metadataHash);
    const evidenceId = ethers.utils.keccak256(ethers.utils.toUtf8Bytes(cid + metadataHash.slice(2)));
    const record = await reg.getEvidence(evidenceId);
    expect(record[0]).to.equal(owner.address);
  });
});
