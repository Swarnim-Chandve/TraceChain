import app from '../backend/src/index.js';
import { contractService } from '../backend/src/services/contract.js';

let isReady = false;

export default async function handler(req, res) {
  if (!isReady) {
    try {
      await contractService.initialize();
      isReady = true;
    } catch (e) {
      console.warn('Contract initialization note:', e.message);
    }
  }
  return app(req, res);
}
