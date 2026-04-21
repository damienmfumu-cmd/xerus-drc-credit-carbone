// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/AccessControl.sol";
import "@openzeppelin/contracts/utils/Counters.sol";

/**
 * @title XerrusCarbonNFT
 * @dev NFT standardisé pour crédits carbone - Compatible Verra/Gold Standard
 * @author XERUS DRC
 */
contract XerrusCarbonNFT is ERC721, AccessControl {
    using Counters for Counters.Counter;
    Counters.Counter private _tokenIdCounter;
    
    bytes32 public constant MINTER_ROLE = keccak256("MINTER_ROLE");
    bytes32 public constant VERIFIER_ROLE = keccak256("VERIFIER_ROLE");
    bytes32 public constant RETIRER_ROLE = keccak256("RETIRER_ROLE");
    
    // Structure standardisée pour métadonnées carbone (compatible Verra/GS)
    struct CarbonMetadata {
        string projectId;           // ID unique du projet (ex: VCS-1234)
        string methodology;         // Méthodologie (VM0009, GS-VER, etc.)
        string standard;            // Standard (VCS, Gold Standard, CCB)
        uint256 vintage;            // Année du crédit
        uint256 tonnesCO2;          // Tonnes de CO2 (avec 2 décimales)
        string country;             // Pays d'origine
        string region;              // Région/Province
        uint256 issuanceDate;       // Date d'émission (timestamp)
        string certificationHash;   // Hash IPFS du certificat
        string coBenefits;          // Co-bénéfices (ODD) au format JSON
        bool isRetired;             // Statut de retrait
        string retirementReason;    // Raison du retrait
        address retiredBy;          // Qui a retiré
        uint256 retirementDate;     // Date de retrait
    }
    
    // Mapping tokenId -> métadonnées
    mapping(uint256 => CarbonMetadata) public carbonMetadata;
    
    // Mapping pour traçabilité complète
    mapping(uint256 => address[]) public ownershipHistory;
    mapping(uint256 => uint256[]) public transferTimestamps;
    
    // Événements pour audit complet
    event CarbonCreditMinted(
        uint256 indexed tokenId,
        string projectId,
        uint256 tonnesCO2,
        string standard,
        address indexed owner
    );
    
    event CarbonCreditRetired(
        uint256 indexed tokenId,
        string reason,
        address indexed retiredBy,
        uint256 timestamp
    );
    
    event CarbonCreditTransferred(
        uint256 indexed tokenId,
        address indexed from,
        address indexed to,
        uint256 timestamp
    );
    
    event MetadataUpdated(
        uint256 indexed tokenId,
        string field,
        string newValue
    );
    
    constructor() ERC721("Xerrus Carbon Credit", "XCC") {
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(MINTER_ROLE, msg.sender);
        _grantRole(VERIFIER_ROLE, msg.sender);
        _grantRole(RETIRER_ROLE, msg.sender);
    }
    
    /**
     * @dev Mint un nouveau crédit carbone avec métadonnées standardisées
     */
    function mintCarbonCredit(
        address to,
        string memory projectId,
        string memory methodology,
        string memory standard,
        uint256 vintage,
        uint256 tonnesCO2,
        string memory country,
        string memory region,
        string memory certificationHash,
        string memory coBenefits
    ) public onlyRole(MINTER_ROLE) returns (uint256) {
        require(tonnesCO2 > 0, "Tonnes must be > 0");
        require(bytes(projectId).length > 0, "Project ID required");
        
        _tokenIdCounter.increment();
        uint256 tokenId = _tokenIdCounter.current();
        
        _safeMint(to, tokenId);
        
        carbonMetadata[tokenId] = CarbonMetadata({
            projectId: projectId,
            methodology: methodology,
            standard: standard,
            vintage: vintage,
            tonnesCO2: tonnesCO2,
            country: country,
            region: region,
            issuanceDate: block.timestamp,
            certificationHash: certificationHash,
            coBenefits: coBenefits,
            isRetired: false,
            retirementReason: "",
            retiredBy: address(0),
            retirementDate: 0
        });
        
        ownershipHistory[tokenId].push(to);
        transferTimestamps[tokenId].push(block.timestamp);
        
        emit CarbonCreditMinted(tokenId, projectId, tonnesCO2, standard, to);
        
        return tokenId;
    }
    
    /**
     * @dev Retirer définitivement un crédit carbone
     */
    function retireCredit(uint256 tokenId, string memory reason) 
        public 
        onlyRole(RETIRER_ROLE) 
    {
        require(_exists(tokenId), "Token does not exist");
        require(!carbonMetadata[tokenId].isRetired, "Already retired");
        require(ownerOf(tokenId) == msg.sender || hasRole(DEFAULT_ADMIN_ROLE, msg.sender), 
            "Not owner or admin");
        
        carbonMetadata[tokenId].isRetired = true;
        carbonMetadata[tokenId].retirementReason = reason;
        carbonMetadata[tokenId].retiredBy = msg.sender;
        carbonMetadata[tokenId].retirementDate = block.timestamp;
        
        emit CarbonCreditRetired(tokenId, reason, msg.sender, block.timestamp);
    }
    
    /**
     * @dev Transfert avec enregistrement d'historique
     */
    function transferFrom(address from, address to, uint256 tokenId) 
        public 
        override 
    {
        require(!carbonMetadata[tokenId].isRetired, "Cannot transfer retired credit");
        super.transferFrom(from, to, tokenId);
        
        ownershipHistory[tokenId].push(to);
        transferTimestamps[tokenId].push(block.timestamp);
        
        emit CarbonCreditTransferred(tokenId, from, to, block.timestamp);
    }
    
    /**
     * @dev Mise à jour des métadonnées (réservé aux vérificateurs)
     */
    function updateMetadata(
        uint256 tokenId,
        string memory field,
        string memory newValue
    ) public onlyRole(VERIFIER_ROLE) {
        require(_exists(tokenId), "Token does not exist");
        
        if (keccak256(bytes(field)) == keccak256(bytes("coBenefits"))) {
            carbonMetadata[tokenId].coBenefits = newValue;
        } else if (keccak256(bytes(field)) == keccak256(bytes("certificationHash"))) {
            carbonMetadata[tokenId].certificationHash = newValue;
        }
        
        emit MetadataUpdated(tokenId, field, newValue);
    }
    
    /**
     * @dev Obtenir l'historique complet d'un crédit
     */
    function getFullHistory(uint256 tokenId) 
        public 
        view 
        returns (
            CarbonMetadata memory metadata,
            address[] memory owners,
            uint256[] memory timestamps
        ) 
    {
        require(_exists(tokenId), "Token does not exist");
        return (
            carbonMetadata[tokenId],
            ownershipHistory[tokenId],
            transferTimestamps[tokenId]
        );
    }
    
    /**
     * @dev Vérifier si un crédit est valide (non retiré)
     */
    function isValid(uint256 tokenId) public view returns (bool) {
        return _exists(tokenId) && !carbonMetadata[tokenId].isRetired;
    }
    
    /**
     * @dev Obtenir tous les tokens d'un propriétaire avec leurs métadonnées
     */
    function getTokensByOwner(address owner) 
        public 
        view 
        returns (uint256[] memory, CarbonMetadata[] memory) 
    {
        uint256 balance = balanceOf(owner);
        uint256[] memory tokens = new uint256[](balance);
        CarbonMetadata[] memory metadata = new CarbonMetadata[](balance);
        
        uint256 index = 0;
        for (uint256 i = 1; i <= _tokenIdCounter.current(); i++) {
            if (_exists(i) && ownerOf(i) == owner) {
                tokens[index] = i;
                metadata[index] = carbonMetadata[i];
                index++;
            }
        }
        
        return (tokens, metadata);
    }
    
    /**
     * @dev Support pour l'interface IERC721Metadata
     */
    function tokenURI(uint256 tokenId) public view override returns (string memory) {
        require(_exists(tokenId), "Token does not exist");
        
        CarbonMetadata memory meta = carbonMetadata[tokenId];
        
        // Générer URI avec métadonnées (à héberger sur IPFS)
        return string(abi.encodePacked(
            "ipfs://", meta.certificationHash, "/metadata.json"
        ));
    }
    
    function supportsInterface(bytes4 interfaceId) 
        public 
        view 
        override(ERC721, AccessControl) 
        returns (bool) 
    {
        return super.supportsInterface(interfaceId);
    }
}