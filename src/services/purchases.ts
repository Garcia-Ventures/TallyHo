import type {
  ProGrantListener,
  ProRevokeListener,
  ProSyncResult,
  PurchaseResult,
  PurchasesOfferings,
} from './purchases.types';

export { PRO_ENTITLEMENT_ID } from './purchases.constants';
export type {
  ProGrantListener,
  ProRevokeListener,
  ProSyncResult,
  PurchaseResult,
  PurchasesOffering,
  PurchasesOfferings,
  PurchasesPackage,
  PurchasesProduct,
} from './purchases.types';

export async function initPurchases(): Promise<void> {
  // Base fallback for non-platform runtimes (unit tests) — intentionally a no-op.
}

export function setProGrantListener(_listener: ProGrantListener): void {
  // Native RevenueCat registers the real listener. Tests and web no-op unless purchases.web overrides it.
}

export function setProRevokeListener(_listener: ProRevokeListener): void {
  // Native / web register the real listener. Tests keep this no-op.
}

/** No store on the base stub — leave local Pro state untouched. */
export async function syncProEntitlement(): Promise<ProSyncResult> {
  return { synced: false, isPro: false };
}

export async function getCustomerInfo(): Promise<null> {
  return null;
}

export async function getOfferings(): Promise<PurchasesOfferings | null> {
  return null;
}

export async function purchasePackage(): Promise<PurchaseResult> {
  return { success: false, isPro: false, error: 'Purchases unavailable on this platform' };
}

export async function purchasePackageByIdentifier(
  _tier: 'lifetime' | 'yearly' | 'monthly',
  _email?: string,
): Promise<PurchaseResult> {
  return { success: false, isPro: false, error: 'Purchases unavailable on this platform' };
}

export async function purchaseAdFreePackage(): Promise<PurchaseResult> {
  return { success: false, isPro: false, error: 'Purchases unavailable on this platform' };
}

export async function restoreAdFreePurchases(_email?: string): Promise<PurchaseResult> {
  return { success: false, isPro: false, error: 'Purchases unavailable on this platform' };
}

export async function presentPaywall(): Promise<PurchaseResult> {
  return { success: false, isPro: false, error: 'Purchases unavailable on this platform' };
}

export async function presentCustomerCenter(): Promise<boolean> {
  return false;
}
