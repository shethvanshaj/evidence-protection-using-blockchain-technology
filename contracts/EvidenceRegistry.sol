// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract EvidenceRegistry {
    struct Evidence {
        address owner;
        string cid;
        bytes32 metadataHash;
        uint256 timestamp;
        bool revoked;
    }

    mapping(bytes32 => Evidence) private evidences;
    mapping(bytes32 => bytes32[]) private custodyLog;

    event EvidenceRegistered(bytes32 indexed evidenceId, address indexed owner, string cid, bytes32 metadataHash, uint256 timestamp);
    event EvidenceTransferred(bytes32 indexed evidenceId, address indexed from, address indexed to, uint256 timestamp);
    event EvidenceRevoked(bytes32 indexed evidenceId, address indexed by, uint256 timestamp);

    function _generateId(string memory cid, bytes32 metadataHash) internal pure returns (bytes32) {
        return keccak256(abi.encodePacked(cid, metadataHash));
    }

    function registerEvidence(string memory cid, bytes32 metadataHash) public returns (bytes32) {
        bytes32 evidenceId = _generateId(cid, metadataHash);
        require(evidences[evidenceId].timestamp == 0, "Evidence already registered");

        evidences[evidenceId] = Evidence({
            owner: msg.sender,
            cid: cid,
            metadataHash: metadataHash,
            timestamp: block.timestamp,
            revoked: false
        });

        custodyLog[evidenceId].push(keccak256(abi.encodePacked(msg.sender, block.timestamp, "REGISTER")));

        emit EvidenceRegistered(evidenceId, msg.sender, cid, metadataHash, block.timestamp);
        return evidenceId;
    }

    function transferEvidence(bytes32 evidenceId, address to) public {
        Evidence storage e = evidences[evidenceId];
        require(e.timestamp != 0, "Evidence not found");
        require(!e.revoked, "Evidence revoked");
        require(msg.sender == e.owner, "Only owner can transfer");

        address from = e.owner;
        e.owner = to;
        custodyLog[evidenceId].push(keccak256(abi.encodePacked(msg.sender, to, block.timestamp, "TRANSFER")));

        emit EvidenceTransferred(evidenceId, from, to, block.timestamp);
    }

    function revokeEvidence(bytes32 evidenceId) public {
        Evidence storage e = evidences[evidenceId];
        require(e.timestamp != 0, "Evidence not found");
        require(msg.sender == e.owner, "Only owner can revoke");
        e.revoked = true;
        custodyLog[evidenceId].push(keccak256(abi.encodePacked(msg.sender, block.timestamp, "REVOKE")));

        emit EvidenceRevoked(evidenceId, msg.sender, block.timestamp);
    }

    function getEvidence(bytes32 evidenceId) public view returns (address owner, string memory cid, bytes32 metadataHash, uint256 timestamp, bool revoked) {
        Evidence storage e = evidences[evidenceId];
        require(e.timestamp != 0, "Evidence not found");
        return (e.owner, e.cid, e.metadataHash, e.timestamp, e.revoked);
    }

    function getCustodyLog(bytes32 evidenceId) public view returns (bytes32[] memory) {
        return custodyLog[evidenceId];
    }
}
