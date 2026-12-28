/* tslint:disable */
/* eslint-disable */

export type TrustedMasterKey = { uid: string; masterPublicKeyHex: string };
export type PreparedDevice = {
    uid: string;
    deviceId: string;
    devicePublicKeyHex: string;
    createdAt: string;
    canonicalCertJson: string;
    signingPayload: Uint8Array;
};
export type DevicePublicInfo = {
    deviceId: string;
    devicePublicKey: Uint8Array;
    signaturePublicKey: Uint8Array;
};
export type MemberInfo = {
    uid: string;
    deviceId: string;
    signaturePublicKey: Uint8Array;
    leafIndex: number;
};
export type ProcessedMessage =
| { kind: "application"; senderUid: string; senderDeviceId: string; epoch: number; plaintext: Uint8Array }
| { kind: "commit"; epoch: number; addedDeviceIds: string[]; removedDeviceIds: string[] }
| { kind: "ignored"; reason: string };
export type PendingCommit = { baseEpoch: number; commit: Uint8Array; welcome: Uint8Array | null };
/** Shape of every rejection / thrown error. */
export type ChatlyyCryptoError = Error & { code: string; message: string };



/**
 * The Chatlyy MLS engine. Create exactly one per dedicated Web Worker.
 */
export class CryptoEngine {
    free(): void;
    [Symbol.dispose](): void;
    /**
     * Gate 1 + stage an Add commit. The commit stays staged (not merged).
     */
    addMembers(convId: string, keyPackages: Uint8Array[]): Promise<{ commit: Uint8Array; welcome: Uint8Array }>;
    /**
     * Discard the staged commit after the server rejected it.
     */
    clearPendingCommit(convId: string): Promise<void>;
    /**
     * Create a new group for `convId`.
     */
    createGroup(convId: string): Promise<void>;
    /**
     * Encrypt an application message.
     */
    encrypt(convId: string, plaintext: Uint8Array): Promise<Uint8Array>;
    /**
     * Export the device identity (contains private keys: encrypt it).
     */
    exportDeviceIdentityState(): Promise<Uint8Array>;
    /**
     * Export the full state of one group (contains secrets: encrypt it).
     */
    exportState(convId: string): Promise<Uint8Array>;
    /**
     * Step 2 of provisioning: verify the raw 64-byte master signature and
     * activate the device.
     */
    finalizeDevice(masterSignature: Uint8Array): Promise<DevicePublicInfo>;
    /**
     * Generate `n` KeyPackages; the final one is the last-resort KeyPackage.
     */
    generateKeyPackages(n: number): Promise<Uint8Array[]>;
    /**
     * Whether a staged commit exists.
     */
    hasPendingCommit(convId: string): Promise<boolean>;
    /**
     * Import a device identity. Fails closed on bad header/version/hash.
     */
    importDeviceIdentityState(state: Uint8Array): Promise<void>;
    /**
     * Import a group state. Fails closed on bad header/version/hash.
     */
    importState(state: Uint8Array): Promise<void>;
    /**
     * Gate 2 + join a group from a Welcome.
     */
    joinFromWelcome(welcome: Uint8Array): Promise<{ convId: string }>;
    /**
     * List the group members.
     */
    listMembers(convId: string): Promise<MemberInfo[]>;
    /**
     * Merge the staged commit after the server accepted it.
     */
    mergePendingCommit(convId: string): Promise<void>;
    /**
     * Create an engine. Randomness comes from `crypto.getRandomValues`.
     */
    constructor();
    /**
     * The staged commit's exact bytes (for resending after a reload).
     */
    pendingCommit(convId: string): Promise<PendingCommit | null>;
    /**
     * Step 1 of provisioning. The device private key never leaves WASM.
     */
    prepareDevice(uid: string, deviceId: string, createdAt: string): Promise<PreparedDevice>;
    /**
     * Gate 3 (commits) / gate 4 (application messages) + process a message.
     */
    process(convId: string, msg: Uint8Array): Promise<ProcessedMessage>;
    /**
     * Stage a commit removing the given device ids.
     */
    removeMembers(convId: string, deviceIds: string[]): Promise<{ commit: Uint8Array }>;
    /**
     * Stage a self-update commit (key rotation of this device's leaf).
     */
    selfUpdate(convId: string): Promise<{ commit: Uint8Array }>;
    /**
     * Replace the pinned `uid -> master public key` set. Throws a
     * `ChatlyyCryptoError` on malformed input and keeps the previous set.
     */
    setTrustedMasterKeys(entries: TrustedMasterKey[]): void;
    /**
     * `0xF001`
     */
    readonly certSignatureExtensionType: number;
    /**
     * `"MLS_128_DHKEMX25519_AES128GCM_SHA256_Ed25519"`
     */
    readonly ciphersuite: string;
}

/**
 * The private-use LeafNode extension type carrying the master signature.
 */
export function certSignatureExtensionType(): number;

/**
 * The only allowed ciphersuite, by its RFC 9420 name.
 */
export function ciphersuite(): string;

export type InitInput = RequestInfo | URL | Response | BufferSource | WebAssembly.Module;

export interface InitOutput {
    readonly memory: WebAssembly.Memory;
    readonly __wbg_cryptoengine_free: (a: number, b: number) => void;
    readonly certSignatureExtensionType: () => number;
    readonly ciphersuite: () => [number, number];
    readonly cryptoengine_addMembers: (a: number, b: any, c: any) => any;
    readonly cryptoengine_certSignatureExtensionType: (a: number) => number;
    readonly cryptoengine_ciphersuite: (a: number) => [number, number];
    readonly cryptoengine_clearPendingCommit: (a: number, b: any) => any;
    readonly cryptoengine_createGroup: (a: number, b: any) => any;
    readonly cryptoengine_encrypt: (a: number, b: any, c: any) => any;
    readonly cryptoengine_exportDeviceIdentityState: (a: number) => any;
    readonly cryptoengine_exportState: (a: number, b: any) => any;
    readonly cryptoengine_finalizeDevice: (a: number, b: any) => any;
    readonly cryptoengine_generateKeyPackages: (a: number, b: number) => any;
    readonly cryptoengine_hasPendingCommit: (a: number, b: any) => any;
    readonly cryptoengine_importDeviceIdentityState: (a: number, b: any) => any;
    readonly cryptoengine_importState: (a: number, b: any) => any;
    readonly cryptoengine_joinFromWelcome: (a: number, b: any) => any;
    readonly cryptoengine_listMembers: (a: number, b: any) => any;
    readonly cryptoengine_mergePendingCommit: (a: number, b: any) => any;
    readonly cryptoengine_new: () => number;
    readonly cryptoengine_pendingCommit: (a: number, b: any) => any;
    readonly cryptoengine_prepareDevice: (a: number, b: any, c: any, d: any) => any;
    readonly cryptoengine_process: (a: number, b: any, c: any) => any;
    readonly cryptoengine_removeMembers: (a: number, b: any, c: any) => any;
    readonly cryptoengine_selfUpdate: (a: number, b: any) => any;
    readonly cryptoengine_setTrustedMasterKeys: (a: number, b: any) => [number, number];
    readonly __wbindgen_malloc: (a: number, b: number) => number;
    readonly __wbindgen_realloc: (a: number, b: number, c: number, d: number) => number;
    readonly __wbindgen_free: (a: number, b: number, c: number) => void;
    readonly __wbindgen_exn_store: (a: number) => void;
    readonly __externref_table_alloc: () => number;
    readonly __wbindgen_externrefs: WebAssembly.Table;
    readonly __externref_table_dealloc: (a: number) => void;
    readonly __wbindgen_start: () => void;
}

export type SyncInitInput = BufferSource | WebAssembly.Module;

/**
 * Instantiates the given `module`, which can either be bytes or
 * a precompiled `WebAssembly.Module`.
 *
 * @param {{ module: SyncInitInput }} module - Passing `SyncInitInput` directly is deprecated.
 *
 * @returns {InitOutput}
 */
export function initSync(module: { module: SyncInitInput } | SyncInitInput): InitOutput;

/**
 * If `module_or_path` is {RequestInfo} or {URL}, makes a request and
 * for everything else, calls `WebAssembly.instantiate` directly.
 *
 * @param {{ module_or_path: InitInput | Promise<InitInput> }} module_or_path - Passing `InitInput` directly is deprecated.
 *
 * @returns {Promise<InitOutput>}
 */
export default function __wbg_init (module_or_path?: { module_or_path: InitInput | Promise<InitInput> } | InitInput | Promise<InitInput>): Promise<InitOutput>;
