import { ethers } from 'ethers';
import { logger } from '../utils/logger.js';
import { AppError } from '../middleware/errorHandler.js';

// ProductRegistry ABI - limited to the calls exercised by the API layer.
const PRODUCT_REGISTRY_ABI = [
  // Read functions
  'function getProduct(uint256 productId) view returns (tuple(uint256 id, string lotId, string productName, string origin, string ipfsHash, address manufacturer, uint256 createdAt, uint256 verificationCount, bool active))',
  'function getCustodyHistory(uint256 productId) view returns (tuple(address custodian, uint256 timestamp, string locationNote)[])',
  'function currentCustodian(uint256 productId) view returns (address)',
  'function verifyProduct(uint256 productId) returns (bool exists, tuple(uint256 id, string lotId, string productName, string origin, string ipfsHash, address manufacturer, uint256 createdAt, uint256 verificationCount, bool active) product, tuple(address custodian, uint256 timestamp, string locationNote)[] history, address custodian)',
  // Write functions
  'function registerProduct(string lotId, string productName, string origin, string ipfsHash) returns (uint256)',
  'function transferCustody(uint256 productId, address newCustodian, string locationNote)',
  // Stats
  'function getTotalProducts() view returns (uint256)',
  // Events
  'event ProductRegistered(uint256 indexed productId, string lotId, address indexed manufacturer, uint256 timestamp)',
  'event CustodyTransferred(uint256 indexed productId, address indexed fromCustodian, address indexed toCustodian, string location, uint256 timestamp)',
  'event ProductVerified(uint256 indexed productId, address verifier, uint256 newCount, uint256 timestamp)'
];

// Verification counts above this threshold are treated as suspicious by the API.
const FRAUD_THRESHOLD = 100;

class ContractService {
  constructor() {
    this.provider = null;
    this.contract = null;
  }

  /**
   * Bootstraps a read-only contract instance and shared JSON-RPC provider.
   * The signer is created lazily for write operations so startup can still
   * succeed in read-mostly environments.
   */
  async initialize() {
    try {
      this.contractAddress = process.env.CONTRACT_ADDRESS;
      this.rpcUrl = process.env.AVALANCHE_RPC_URL || 'https://api.avax-test.network/ext/bc/C/rpc';
      this.privateKey = process.env.PRIVATE_KEY;

      if (!this.contractAddress) {
        logger.warn('CONTRACT_ADDRESS not configured');
        return;
      }

      // Create provider
      this.provider = new ethers.JsonRpcProvider(this.rpcUrl);

      // Test connection
      await this.provider.getNetwork();
      logger.info('Connected to blockchain network');

      // Create contract instance
      this.contract = new ethers.Contract(
        this.contractAddress,
        PRODUCT_REGISTRY_ABI,
        this.provider
      );

      logger.info(`Contract initialized at ${this.contractAddress}`);
    } catch (error) {
      logger.error('Failed to initialize contract service', error);
    }
  }

  async ensureInitialized() {
    if (!this.contract || !this.provider) {
      await this.initialize();
    }
  }

  /**
   * Returns the wallet used for write operations against the contract.
   */
  getSigner() {
    const pk = this.privateKey || process.env.PRIVATE_KEY;
    if (!pk) {
      throw new AppError('PRIVATE_KEY not configured', 500, 'MISSING_PRIVATE_KEY');
    }

    return new ethers.Wallet(pk, this.provider);
  }

  /**
   * Registers a product on-chain and normalizes the emitted event into
   * a JSON-safe response shape for the REST API.
   */
  async registerProduct(lotId, productName, origin, ipfsHash) {
    try {
      const signer = this.getSigner();
      const contractWithSigner = this.contract.connect(signer);

      logger.info(`Registering product: ${productName} (Lot: ${lotId})`);

      const tx = await contractWithSigner.registerProduct(
        lotId,
        productName,
        origin,
        ipfsHash
      );

      logger.info(`Transaction sent: ${tx.hash}`);
      const receipt = await tx.wait();

      // Extract product ID from event
      const event = receipt.logs.find(
        log => log.topics[0] === ethers.id('ProductRegistered(uint256,string,address,uint256)')
      );

      let productId = null;
      if (event) {
        productId = Number(event.topics[1]);
      }

      logger.info(`Product registered successfully with ID: ${productId}`);

      return {
        productId,
        transactionHash: tx.hash,
        blockNumber: receipt.blockNumber
      };
    } catch (error) {
      logger.error('Failed to register product', error);
      throw new AppError(
        error.message || 'Failed to register product',
        400,
        'REGISTRATION_FAILED'
      );
    }
  }

  /**
   * Transfers custody of a product using the server signer.
   */
  async transferCustody(productId, newCustodian, locationNote) {
    try {
      const signer = this.getSigner();
      const contractWithSigner = this.contract.connect(signer);

      logger.info(`Transferring custody of product ${productId} to ${newCustodian}`);

      const tx = await contractWithSigner.transferCustody(
        BigInt(productId),
        newCustodian,
        locationNote
      );

      logger.info(`Transaction sent: ${tx.hash}`);
      const receipt = await tx.wait();

      logger.info(`Custody transferred successfully`);

      return {
        transactionHash: tx.hash,
        blockNumber: receipt.blockNumber
      };
    } catch (error) {
      logger.error('Failed to transfer custody', error);

      if (error.message.includes('not current custodian')) {
        throw new AppError(
          'Only current custodian can transfer custody',
          403,
          'NOT_CUSTODIAN'
        );
      }

      throw new AppError(
        error.message || 'Failed to transfer custody',
        400,
        'TRANSFER_FAILED'
      );
    }
  }

  /**
   * Verifies a product through the state-changing contract method, then re-reads
   * the product snapshot so the API returns the incremented counter and latest
   * custody chain in a single response.
   */
  async verifyProduct(productId) {
    try {
      await this.ensureInitialized();
      const pk = this.privateKey || process.env.PRIVATE_KEY;
      let txHash = null;

      if (pk && this.contract && this.provider) {
        try {
          const signer = new ethers.Wallet(pk, this.provider);
          const contractWithSigner = this.contract.connect(signer);
          logger.info(`Verifying product ${productId} on-chain with signer ${signer.address}`);
          const tx = await contractWithSigner.verifyProduct(BigInt(productId));
          await tx.wait();
          txHash = tx.hash;
          logger.info(`On-chain verification counter incremented. Tx: ${tx.hash}`);
        } catch (txError) {
          logger.warn(`On-chain verification counter tx note: ${txError.message}`);
        }
      }

      const { product, history, currentCustodian } = await this.getProductWithHistory(productId);
      const verificationCount = product.verificationCount;
      const status = verificationCount > FRAUD_THRESHOLD ? 'suspicious' : 'authentic';

      return {
        transactionHash: txHash,
        product,
        custodyHistory: history,
        currentCustodian,
        verificationCount,
        status
      };
    } catch (error) {
      logger.error('Failed to verify product', error);
      throw new AppError(
        error.message || 'Failed to verify product',
        error.status || 400,
        error.code || 'VERIFICATION_FAILED'
      );
    }
  }

  /**
   * Reads a product tuple from the contract and converts bigint fields into
   * primitives the API can serialize directly.
   */
  async getProduct(productId) {
    try {
      await this.ensureInitialized();
      const product = await this.contract.getProduct(BigInt(productId));

      return {
        id: Number(product.id),
        lotId: product.lotId,
        productName: product.productName,
        origin: product.origin,
        ipfsHash: product.ipfsHash,
        manufacturer: product.manufacturer,
        createdAt: Number(product.createdAt),
        verificationCount: Number(product.verificationCount),
        active: product.active
      };
    } catch (error) {
      logger.error(`Failed to get product ${productId}`, error);

      if (error.message.includes('ProductNotFound') || error.message.includes('revert')) {
        throw new AppError('Product not found', 404, 'PRODUCT_NOT_FOUND');
      }

      throw new AppError(
        error.message || 'Failed to get product',
        500,
        'CONTRACT_READ_FAILED'
      );
    }
  }

  /**
   * Reads the custody history array for a product and normalizes the timestamps
   * and BigInts.
   */
  async getCustodyHistory(productId) {
    try {
      await this.ensureInitialized();
      const history = await this.contract.getCustodyHistory(BigInt(productId));

      return history.map(record => ({
        custodian: record.custodian,
        timestamp: Number(record.timestamp),
        locationNote: record.locationNote
      }));
    } catch (error) {
      logger.error(`Failed to get custody history for product ${productId}`, error);
      throw new AppError(
        error.message || 'Failed to get custody history',
        500,
        'CONTRACT_READ_FAILED'
      );
    }
  }

  /**
   * Reads the current custodian address for a product.
   */
  async getCurrentCustodian(productId) {
    try {
      await this.ensureInitialized();
      return await this.contract.currentCustodian(BigInt(productId));
    } catch (error) {
      logger.error(`Failed to get current custodian for product ${productId}`, error);
      throw new AppError(
        error.message || 'Failed to get current custodian',
        500,
        'CONTRACT_READ_FAILED'
      );
    }
  }

  /**
   * Aggregates product details, custody history, and current custodian into
   * a single read operation.
   */
  async getProductWithHistory(productId) {
    try {
      await this.ensureInitialized();
      const [product, history, currentCustodian] = await Promise.all([
        this.getProduct(productId),
        this.getCustodyHistory(productId),
        this.getCurrentCustodian(productId)
      ]);

      return {
        product,
        history,
        currentCustodian
      };
    } catch (error) {
      logger.error(`Failed to get product with history for ${productId}`, error);
      throw error;
    }
  }

  /**
   * Reads the total number of registered products from the contract.
   */
  async getTotalProducts() {
    try {
      await this.ensureInitialized();
      const total = await this.contract.getTotalProducts();
      return Number(total);
    } catch (error) {
      logger.error('Failed to get total products', error);
      throw new AppError(
        error.message || 'Failed to get total products',
        500,
        'CONTRACT_READ_FAILED'
      );
    }
  }
}

// Create singleton instance
const contractService = new ContractService();

export { contractService };
