// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/access/AccessControl.sol";
import "@openzeppelin/contracts/token/ERC721/IERC721.sol";

/**
 * @title CrossChainCarbonBridge
 * @dev Pont pour interopérabilité entre registres carbone
 * @author XERUS DRC
 */
contract CrossChainCarbonBridge is AccessControl {
    bytes32 public constant BRIDGE_OPERATOR = keccak256("BRIDGE_OPERATOR");
    
    // Structure pour les demandes de pont
    struct BridgeRequest {
        uint256 sourceTokenId;
        string sourceRegistry;      // Ex: "Hedera", "Polygon", "Verra"
        string targetRegistry;      // Ex: "Ethereum", "GoldStandard"
        address sourceOwner;
        address targetOwner;
        uint256 timestamp;
        BridgeStatus status;
        string metadata;            // JSON avec infos supplémentaires
    }
    
    enum BridgeStatus { PENDING, PROCESSED, REJECTED, COMPLETED }
    
    // Mapping requestId -> BridgeRequest
    mapping(bytes32 => BridgeRequest) public requests;
    
    // Mapping pour tokens verrouillés
    mapping(uint256 => bool) public lockedTokens;
    
    // Mapping registres supportés
    mapping(string => bool) public supportedRegistries;
    
    // Événements
    event BridgeRequested(
        bytes32 indexed requestId,
        uint256 tokenId,
        string sourceRegistry,
        string targetRegistry
    );
    
    event BridgeCompleted(
        bytes32 indexed requestId,
        string targetRegistry,
        uint256 newTokenId
    );
    
    event RegistryAdded(string registry);
    event RegistryRemoved(string registry);
    
    constructor() {
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(BRIDGE_OPERATOR, msg.sender);
        
        // Registres supportés par défaut
        supportedRegistries["Hedera"] = true;
        supportedRegistries["Polygon"] = true;
        supportedRegistries["Ethereum"] = true;
        supportedRegistries["Verra"] = true;
        supportedRegistries["GoldStandard"] = true;
    }
    
    /**
     * @dev Demander un transfert cross-chain
     */
    function requestBridge(
        uint256 tokenId,
        string memory sourceRegistry,
        string memory targetRegistry,
        address targetOwner,
        string memory metadata
    ) public returns (bytes32) {
        require(supportedRegistries[sourceRegistry], "Source registry not supported");
        require(supportedRegistries[targetRegistry], "Target registry not supported");
        require(!lockedTokens[tokenId], "Token already locked");
        
        bytes32 requestId = keccak256(
            abi.encodePacked(tokenId, sourceRegistry, targetRegistry, block.timestamp, msg.sender)
        );
        
        requests[requestId] = BridgeRequest({
            sourceTokenId: tokenId,
            sourceRegistry: sourceRegistry,
            targetRegistry: targetRegistry,
            sourceOwner: msg.sender,
            targetOwner: targetOwner,
            timestamp: block.timestamp,
            status: BridgeStatus.PENDING,
            metadata: metadata
        });
        
        lockedTokens[tokenId] = true;
        
        emit BridgeRequested(requestId, tokenId, sourceRegistry, targetRegistry);
        
        return requestId;
    }
    
    /**
     * @dev Compléter un bridge (appelé par l'opérateur)
     */
    function completeBridge(
        bytes32 requestId,
        uint256 newTokenId
    ) public onlyRole(BRIDGE_OPERATOR) {
        BridgeRequest storage req = requests[requestId];
        require(req.status == BridgeStatus.PENDING, "Invalid request status");
        
        req.status = BridgeStatus.COMPLETED;
        
        emit BridgeCompleted(requestId, req.targetRegistry, newTokenId);
    }
    
    /**
     * @dev Ajouter un registre supporté
     */
    function addRegistry(string memory registry) public onlyRole(DEFAULT_ADMIN_ROLE) {
        supportedRegistries[registry] = true;
        emit RegistryAdded(registry);
    }
    
    /**
     * @dev Obtenir les détails d'une demande
     */
    function getRequest(bytes32 requestId) public view returns (BridgeRequest memory) {
        return requests[requestId];
    }
}