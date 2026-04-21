// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/access/AccessControl.sol";
import "@chainlink/contracts/src/v0.8/interfaces/AggregatorV3Interface.sol";

/**
 * @title CarbonOracle
 * @dev Oracle pour données environnementales (dMRV)
 * @author XERUS DRC
 */
contract CarbonOracle is AccessControl {
    bytes32 public constant ORACLE_NODE = keccak256("ORACLE_NODE");
    
    // Structure pour données satellite
    struct SatelliteData {
        uint256 timestamp;
        int256 ndvi;           // Indice de végétation (x100)
        uint256 forestCover;   // % couverture forestière (x100)
        uint256 carbonStock;   // Estimation carbone (tonnes/ha)
        string ipfsHash;       // Données brutes sur IPFS
    }
    
    // Structure pour données IoT
    struct IoTData {
        uint256 timestamp;
        int256 temperature;    // °C (x100)
        uint256 humidity;      // % (x100)
        uint256 soilCarbon;    // Carbone du sol (tonnes/ha)
        uint256 biomass;       // Biomasse (tonnes/ha)
        string deviceId;       // ID du capteur
    }
    
    // Mapping projectId -> données satellite
    mapping(string => SatelliteData[]) public satelliteData;
    
    // Mapping projectId -> données IoT
    mapping(string => IoTData[]) public iotData;
    
    // Mapping projectId -> score de confiance
    mapping(string => uint256) public confidenceScore;
    
    // Événements
    event SatelliteDataUpdated(string projectId, uint256 timestamp, int256 ndvi);
    event IoTDataUpdated(string projectId, uint256 timestamp, string deviceId);
    event ConfidenceScoreUpdated(string projectId, uint256 score);
    
    constructor() {
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(ORACLE_NODE, msg.sender);
    }
    
    /**
     * @dev Soumettre des données satellite
     */
    function submitSatelliteData(
        string memory projectId,
        int256 ndvi,
        uint256 forestCover,
        uint256 carbonStock,
        string memory ipfsHash
    ) public onlyRole(ORACLE_NODE) {
        SatelliteData memory data = SatelliteData({
            timestamp: block.timestamp,
            ndvi: ndvi,
            forestCover: forestCover,
            carbonStock: carbonStock,
            ipfsHash: ipfsHash
        });
        
        satelliteData[projectId].push(data);
        
        // Mettre à jour le score de confiance
        updateConfidenceScore(projectId);
        
        emit SatelliteDataUpdated(projectId, block.timestamp, ndvi);
    }
    
    /**
     * @dev Soumettre des données IoT
     */
    function submitIoTData(
        string memory projectId,
        int256 temperature,
        uint256 humidity,
        uint256 soilCarbon,
        uint256 biomass,
        string memory deviceId
    ) public onlyRole(ORACLE_NODE) {
        IoTData memory data = IoTData({
            timestamp: block.timestamp,
            temperature: temperature,
            humidity: humidity,
            soilCarbon: soilCarbon,
            biomass: biomass,
            deviceId: deviceId
        });
        
        iotData[projectId].push(data);
        
        updateConfidenceScore(projectId);
        
        emit IoTDataUpdated(projectId, block.timestamp, deviceId);
    }
    
    /**
     * @dev Calculer le score de confiance d'un projet
     */
    function updateConfidenceScore(string memory projectId) internal {
        uint256 satelliteCount = satelliteData[projectId].length;
        uint256 iotCount = iotData[projectId].length;
        
        // Score basé sur la fréquence et la diversité des données
        uint256 score = 50; // Score de base
        
        if (satelliteCount > 10) score += 20;
        else if (satelliteCount > 5) score += 10;
        
        if (iotCount > 10) score += 20;
        else if (iotCount > 5) score += 10;
        
        // Vérifier la fraîcheur des données (< 30 jours)
        if (satelliteCount > 0) {
            SatelliteData memory latest = satelliteData[projectId][satelliteCount - 1];
            if (block.timestamp - latest.timestamp < 30 days) score += 10;
        }
        
        confidenceScore[projectId] = score > 100 ? 100 : score;
        
        emit ConfidenceScoreUpdated(projectId, confidenceScore[projectId]);
    }
    
    /**
     * @dev Obtenir les dernières données satellite
     */
    function getLatestSatelliteData(string memory projectId) 
        public 
        view 
        returns (SatelliteData memory) 
    {
        require(satelliteData[projectId].length > 0, "No satellite data");
        return satelliteData[projectId][satelliteData[projectId].length - 1];
    }
    
    /**
     * @dev Obtenir les dernières données IoT
     */
    function getLatestIoTData(string memory projectId) 
        public 
        view 
        returns (IoTData memory) 
    {
        require(iotData[projectId].length > 0, "No IoT data");
        return iotData[projectId][iotData[projectId].length - 1];
    }
    
    /**
     * @dev Vérifier si un projet est éligible pour mint
     */
    function isEligibleForMint(string memory projectId) 
        public 
        view 
        returns (bool, string memory) 
    {
        if (confidenceScore[projectId] < 70) {
            return (false, "Confidence score too low");
        }
        
        if (satelliteData[projectId].length == 0) {
            return (false, "No satellite data available");
        }
        
        SatelliteData memory latest = getLatestSatelliteData(projectId);
        if (block.timestamp - latest.timestamp > 90 days) {
            return (false, "Satellite data too old (> 90 days)");
        }
        
        return (true, "Eligible");
    }
}