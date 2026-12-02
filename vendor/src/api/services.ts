import { mockServices } from '@/data/mockVendorData';
import type { VendorService, VendorServiceStatus } from './types';

/**
 * No live vendor-priced service catalog endpoint exists — see the mock-data note in
 * api/types.ts (real VendorService is an admin-priced request-to-offer flow, not
 * vendor-managed pricing). In-memory store so Add/Edit/Activate feel real within a
 * session.
 */
let services: VendorService[] = [...mockServices];

const DELAY_MS = 250;
const delay = <T>(value: T) => new Promise<T>((resolve) => setTimeout(() => resolve(value), DELAY_MS));

export type ServiceInput = Omit<VendorService, 'id' | 'bookingsCount'>;

export const servicesApi = {
  list: () => delay([...services]),

  get: (id: string) => delay(services.find((s) => s.id === id) ?? null),

  create: (input: ServiceInput) => {
    const created: VendorService = { ...input, id: `svc_${Date.now()}`, bookingsCount: 0 };
    services = [created, ...services];
    return delay(created);
  },

  update: (id: string, input: ServiceInput) => {
    services = services.map((s) => (s.id === id ? { ...s, ...input } : s));
    return delay(services.find((s) => s.id === id) ?? null);
  },

  setStatus: (id: string, status: VendorServiceStatus) => {
    services = services.map((s) => (s.id === id ? { ...s, status } : s));
    return delay(services.find((s) => s.id === id) ?? null);
  },
};
