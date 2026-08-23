import type { WalletSummary } from './types';

/**
 * No live vendor wallet endpoint exists yet — src/models/wallet.model.js defines the
 * schema, and Vendor.wallet references it, but the only route file
 * (src/routes/wallet/wallet.routes.js) is dead code: never mounted from app.js, and
 * calls authMiddleware(['admin','vendor']) which doesn't match the current
 * zero-arg `authenticate` signature. Wiring real wallet endpoints is a separate,
 * upcoming task — this module is a placeholder so src/queries/useWalletQueries.ts
 * and the Wallet tab have a stable shape to build against without restructuring
 * later, per the phase-5 scope note.
 */
export const walletApi = {
  getSummary: (): Promise<WalletSummary | null> => Promise.resolve(null),
};
