// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

/**
 * @title HederaCarbonToken
 * @dev Token compatible Hedera Token Service (HTS) pour crédits carbone
 * @author XERUS DRC - 2026
 */
contract HederaCarbonToken {
    
    // Structure pour métadonnées CRC (Carbon Removal Credit)
    struct CRCMetadata {
        string projectId;           // ID unique du projet
        string registry;            // Registre d'origine (ex: BCarbon, Verra)
        string methodology;         // Méthodologie (VM0009, etc.)
        string standard;            // VCS, Gold Standard, ISO 14064
        uint256 vintage;            // Millésime
        uint256 tonnesCO2;          // Tonnes de CO2 (x100)
        string country;             // Pays
        string region;              // Région
        uint256 issuanceDate;       // Date d'émission
        string certificationURI;    // URI IPFS du certificat
        string coBenefits;          // Co-bénéfices ODD (JSON)
        bool isRetired;             // Statut de retrait
        string retirementReason;    // Raison du retrait
        address retiredBy;          // Adresse du retireur
        uint256 retirementDate;     // Date de retrait
        string guardianTxId;        // ID transaction Hedera Guardian
    }
    
    // Mapping tokenId -> métadonnées
    mapping(uint256 => CRCMetadata) public tokens;
    
    // Mapping pour l'historique de propriété
    mapping(uint256 => address[]) public ownershipHistory;
    mapping(uint256 => uint256[]) public transferTimestamps;
    
    // Mapping des registres autorisés
    mapping(string => bool) public authorizedRegistries;
    
    // Mapping des standards reconnus
    mapping(string => bool) public recognizedStandards;
    
    uint256 private _tokenIdCounter;
    
    // Événements pour audit complet
    event CarbonTokenMinted(
        uint256 indexed tokenId,
        string projectId,
        string registry,
        string standard,
        uint256 tonnesCO2,
        address indexed owner,
        string guardianTxId
    );
    
    event CarbonTokenRetired(
        uint256 indexed tokenId,
        string reason,
        address indexed retiredBy,
        uint256 timestamp
    );
    
    event CarbonTokenTransferred(
        uint256 indexed tokenId,
        address indexed from,
        address indexed to,
        uint256 timestamp
    );
    
    event RegistryAuthorized(string registry, bool authorized);
    event StandardRecognized(string standard, bool recognized);
    
    constructor() {
        // Autoriser les registres majeurs
        authorizedRegistries["BCarbon"] = true;
        authorizedRegistries["Verra"] = true;
        authorizedRegistries["GoldStandard"] = true;
        authorizedRegistries["ACR"] = true;
        authorizedRegistries["CAR"] = true;
        
        // Reconnaître les standards
        recognizedStandards["VCS"] = true;
        recognizedStandards["GS"] = true;
        recognizedStandards["ISO14064"] = true;
        recognizedStandards["CCB"] = true;
        
        _tokenIdCounter = 0;
    }
    
    /**
     * @dev Mint un crédit carbone avec métadonnées CRC complètes
     * Compatible avec le cadre Carbon Asset NFT de CRC
     */
    function mintCarbonToken(
        address to,
        string memory projectId,
        string memory registry,
        string memory methodology,
        string memory standard,
        uint256 vintage,
        uint256 tonnesCO2,
        string memory country,
        string memory region,
        string memory certificationURI,
        string memory coBenefits,
        string memory guardianTxId
    ) public returns (uint256) {
        require(authorizedRegistries[registry], "Registry not authorized");
        require(recognizedStandards[standard], "Standard not recognized");
        require(tonnesCO2 > 0, "Tonnes must be > 0");
        require(bytes(projectId).length > 0, "Project ID required");
        
        _tokenIdCounter++;
        uint256 tokenId = _tokenIdCounter;
        
        tokens[tokenId] = CRCMetadata({
            projectId: projectId,
            registry: registry,
            methodology: methodology,
            standard: standard,
            vintage: vintage,
            tonnesCO2: tonnesCO2,
            country: country,
            region: region,
            issuanceDate: block.timestamp,
            certificationURI: certificationURI,
            coBenefits: coBenefits,
            isRetired: false,
            retirementReason: "",
            retiredBy: address(0),
            retirementDate: 0,
            guardianTxId: guardianTxId
        });
        
        ownershipHistory[tokenId].push(to);
        transferTimestamps[tokenId].push(block.timestamp);
        
        emit CarbonTokenMinted(tokenId, projectId, registry, standard, tonnesCO2, to, guardianTxId);
        
        return tokenId;
    }
    
    /**
     * @dev Retirer définitivement un crédit (Article 6 compatible)
     */
    function retireToken(uint256 tokenId, string memory reason) public {
        require(tokenId > 0 && tokenId <= _tokenIdCounter, "Token does not exist");
        require(!tokens[tokenId].isRetired, "Already retired");
        require(_isOwner(tokenId, msg.sender), "Not token owner");
        
        tokens[tokenId].isRetired = true;
        tokens[tokenId].retirementReason = reason;
        tokens[tokenId].retiredBy = msg.sender;
        tokens[tokenId].retirementDate = block.timestamp;
        
        emit CarbonTokenRetired(tokenId, reason, msg.sender, block.timestamp);
    }
    
    /**
     * @dev Transfert avec enregistrement d'historique (traçabilité complète)
     */
    function transferToken(address to, uint256 tokenId) public {
        require(!tokens[tokenId].isRetired, "Cannot transfer retired token");
        require(_isOwner(tokenId, msg.sender), "Not token owner");
        require(to != address(0), "Invalid recipient");
        
        ownershipHistory[tokenId].push(to);
        transferTimestamps[tokenId].push(block.timestamp);
        
        emit CarbonTokenTransferred(tokenId, msg.sender, to, block.timestamp);
    }
    
    /**
     * @dev Obtenir l'historique complet d'un token (audit trail)
     */
    function getTokenHistory(uint256 tokenId) 
        public 
        view 
        returns (
            CRCMetadata memory metadata,
            address[] memory owners,
            uint256[] memory timestamps
        ) 
    {
        require(tokenId > 0 && tokenId <= _tokenIdCounter, "Token does not exist");
        return (tokens[tokenId], ownershipHistory[tokenId], transferTimestamps[tokenId]);
    }
    
    /**
     * @dev Vérifier l'éligibilité Article 6 (Accord de Paris)
     */
    function isArticle6Eligible(uint256 tokenId) public view returns (bool, string memory) {
        CRCMetadata memory token = tokens[tokenId];
        
        if (token.isRetired) {
            return (false, "Token already retired");
        }
        
        if (!authorizedRegistries[token.registry]) {
            return (false, "Registry not authorized");
        }
        
        if (!recognizedStandards[token.standard]) {
            return (false, "Standard not recognized");
        }
        
        // Vérifier la correspondance Article 6.2 ou 6.4
        if (keccak256(bytes(token.standard)) == keccak256(bytes("VCS")) ||
            keccak256(bytes(token.standard)) == keccak256(bytes("GS"))) {
            return (true, "Eligible for Article 6.4");
        }
        
        return (true, "Eligible for Article 6.2");
    }
    
    /**
     * @dev Autoriser un nouveau registre
     */
    function authorizeRegistry(string memory registry, bool authorized) public {
        authorizedRegistries[registry] = authorized;
        emit RegistryAuthorized(registry, authorized);
    }
    
    /**
     * @dev Générer rapport de conformité ESG
     */
    function generateESGReport(address owner) 
        public 
        view 
        returns (
            uint256 totalTokens,
            uint256 totalTonnesCO2,
            uint256 retiredTonnes,
            string[] memory projectIds,
            string[] memory standards
        ) 
    {
        uint256 count = 0;
        uint256 totalCO2 = 0;
        uint256 retired = 0;
        
        // Compter les tokens du propriétaire
        for (uint256 i = 1; i <= _tokenIdCounter; i++) {
            if (_isOwner(i, owner)) {
                count++;
                totalCO2 += tokens[i].tonnesCO2;
                if (tokens[i].isRetired) {
                    retired += tokens[i].tonnesCO2;
                }
            }
        }
        
        projectIds = new string[](count);
        standards = new string[](count);
        
        uint256 index = 0;
        for (uint256 i = 1; i <= _tokenIdCounter; i++) {
            if (_isOwner(i, owner)) {
                projectIds[index] = tokens[i].projectId;
                standards[index] = tokens[i].standard;
                index++;
            }
        }
        
        return (count, totalCO2, retired, projectIds, standards);
    }
    
    function _isOwner(uint256 tokenId, address account) internal view returns (bool) {
        address[] memory owners = ownershipHistory[tokenId];
        return owners.length > 0 && owners[owners.length - 1] == account;
    }
}