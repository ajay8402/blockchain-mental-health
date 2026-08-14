// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract PatientAccessControl {
    address public owner;

    // Mapping: patient => list of IPFS hashes
    mapping(address => string[]) private patientFiles;

    // Mapping: patient => doctor => access status
    mapping(address => mapping(address => bool)) private doctorAccess;

    event FileUploaded(address indexed patient, string ipfsHash);
    event AccessGranted(address indexed patient, address indexed doctor);
    event AccessRevoked(address indexed patient, address indexed doctor);

    constructor() {
        owner = msg.sender;
    }



    // 🔐 Patients grant access to doctors
    function grantAccess(address doctor) public {
        doctorAccess[msg.sender][doctor] = true;
        emit AccessGranted(msg.sender, doctor);
    }

    // 🔓 Patients revoke access
    function revokeAccess(address doctor) public {
        doctorAccess[msg.sender][doctor] = false;
        emit AccessRevoked(msg.sender, doctor);
    }

    // 📦 Patients upload IPFS hash
    function storeFileHash(string memory _ipfsHash) public {
        patientFiles[msg.sender].push(_ipfsHash);
        emit FileUploaded(msg.sender, _ipfsHash);
    }

    // 🔍 Patient can see their own files
    function getMyFiles() public view returns (string[] memory) {
        return patientFiles[msg.sender];
    }

    // 🧑‍⚕️ Doctor can view patient files if authorized
    function getFilesByPatient(address _patient) public view returns (string[] memory) {
        require(doctorAccess[_patient][msg.sender], "Not authorized by patient");
        return patientFiles[_patient];
    }

    // ✅ Check if a doctor is authorized by a patient
    function isDoctorAuthorized(address _patient, address _doctor) public view returns (bool) {
        return doctorAccess[_patient][_doctor];
    }
}
