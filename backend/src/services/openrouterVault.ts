import { safeStorage } from 'electron';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import path from 'node:path';

export interface SecretStatus {
  hasKey: boolean;
  encryptionAvailable: boolean;
  updatedAt: string | null;
}

interface VaultRecord {
  updatedAt: string | null;
  encryptedValue: string | null;
}

const VAULT_KEY = 'openrouter_api_key_encrypted';

function readVault(vaultPath: string): Record<string, VaultRecord> {
  if (!existsSync(vaultPath)) {
    return {};
  }
  try {
    const payload = JSON.parse(readFileSync(vaultPath, 'utf8'));
    if (payload && typeof payload === 'object' && !Array.isArray(payload)) {
      return payload as Record<string, VaultRecord>;
    }
  } catch {
    return {};
  }
  return {};
}

function writeVault(vaultPath: string, vault: Record<string, VaultRecord>): void {
  const dir = path.dirname(vaultPath);
  writeFileSync(vaultPath, JSON.stringify(vault, null, 2), 'utf8');
}

export function getSecretStatus(vaultPath: string): SecretStatus {
  const vault = readVault(vaultPath);
  const record = vault[VAULT_KEY];
  return {
    hasKey: !!record?.encryptedValue,
    encryptionAvailable: safeStorage.isEncryptionAvailable(),
    updatedAt: record?.updatedAt || null
  };
}

export function setOpenRouterKey(vaultPath: string, plaintextKey: string): void {
  if (!safeStorage.isEncryptionAvailable()) {
    throw new Error('safeStorage encryption is not available on this system');
  }

  const encrypted = safeStorage.encryptString(plaintextKey).toString('base64');
  const vault = readVault(vaultPath);
  vault[VAULT_KEY] = {
    updatedAt: new Date().toISOString(),
    encryptedValue: encrypted
  };
  writeVault(vaultPath, vault);
}

export function hasStoredOpenRouterKey(vaultPath: string): boolean {
  return getSecretStatus(vaultPath).hasKey;
}
