/* @ts-self-types="./chatlyy_crypto_wasm.d.ts" */

/**
 * The Chatlyy MLS engine. Create exactly one per dedicated Web Worker.
 */
export class CryptoEngine {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        CryptoEngineFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_cryptoengine_free(ptr, 0);
    }
    /**
     * Gate 1 + stage an Add commit. The commit stays staged (not merged).
     * @param {string} convId
     * @param {Uint8Array[]} keyPackages
     * @returns {Promise<{ commit: Uint8Array; welcome: Uint8Array }>}
     */
    addMembers(convId, keyPackages) {
        const ret = wasm.cryptoengine_addMembers(this.__wbg_ptr, convId, keyPackages);
        return ret;
    }
    /**
     * `0xF001`
     * @returns {number}
     */
    get certSignatureExtensionType() {
        const ret = wasm.cryptoengine_certSignatureExtensionType(this.__wbg_ptr);
        return ret;
    }
    /**
     * `"MLS_128_DHKEMX25519_AES128GCM_SHA256_Ed25519"`
     * @returns {string}
     */
    get ciphersuite() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.cryptoengine_ciphersuite(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * Discard the staged commit after the server rejected it.
     * @param {string} convId
     * @returns {Promise<void>}
     */
    clearPendingCommit(convId) {
        const ret = wasm.cryptoengine_clearPendingCommit(this.__wbg_ptr, convId);
        return ret;
    }
    /**
     * Create a new group for `convId`.
     * @param {string} convId
     * @returns {Promise<void>}
     */
    createGroup(convId) {
        const ret = wasm.cryptoengine_createGroup(this.__wbg_ptr, convId);
        return ret;
    }
    /**
     * Encrypt an application message.
     * @param {string} convId
     * @param {Uint8Array} plaintext
     * @returns {Promise<Uint8Array>}
     */
    encrypt(convId, plaintext) {
        const ret = wasm.cryptoengine_encrypt(this.__wbg_ptr, convId, plaintext);
        return ret;
    }
    /**
     * Export the device identity (contains private keys: encrypt it).
     * @returns {Promise<Uint8Array>}
     */
    exportDeviceIdentityState() {
        const ret = wasm.cryptoengine_exportDeviceIdentityState(this.__wbg_ptr);
        return ret;
    }
    /**
     * Export the full state of one group (contains secrets: encrypt it).
     * @param {string} convId
     * @returns {Promise<Uint8Array>}
     */
    exportState(convId) {
        const ret = wasm.cryptoengine_exportState(this.__wbg_ptr, convId);
        return ret;
    }
    /**
     * Step 2 of provisioning: verify the raw 64-byte master signature and
     * activate the device.
     * @param {Uint8Array} masterSignature
     * @returns {Promise<DevicePublicInfo>}
     */
    finalizeDevice(masterSignature) {
        const ret = wasm.cryptoengine_finalizeDevice(this.__wbg_ptr, masterSignature);
        return ret;
    }
    /**
     * Generate `n` KeyPackages; the final one is the last-resort KeyPackage.
     * @param {number} n
     * @returns {Promise<Uint8Array[]>}
     */
    generateKeyPackages(n) {
        const ret = wasm.cryptoengine_generateKeyPackages(this.__wbg_ptr, n);
        return ret;
    }
    /**
     * Whether a staged commit exists.
     * @param {string} convId
     * @returns {Promise<boolean>}
     */
    hasPendingCommit(convId) {
        const ret = wasm.cryptoengine_hasPendingCommit(this.__wbg_ptr, convId);
        return ret;
    }
    /**
     * Import a device identity. Fails closed on bad header/version/hash.
     * @param {Uint8Array} state
     * @returns {Promise<void>}
     */
    importDeviceIdentityState(state) {
        const ret = wasm.cryptoengine_importDeviceIdentityState(this.__wbg_ptr, state);
        return ret;
    }
    /**
     * Import a group state. Fails closed on bad header/version/hash.
     * @param {Uint8Array} state
     * @returns {Promise<void>}
     */
    importState(state) {
        const ret = wasm.cryptoengine_importState(this.__wbg_ptr, state);
        return ret;
    }
    /**
     * Gate 2 + join a group from a Welcome.
     * @param {Uint8Array} welcome
     * @returns {Promise<{ convId: string }>}
     */
    joinFromWelcome(welcome) {
        const ret = wasm.cryptoengine_joinFromWelcome(this.__wbg_ptr, welcome);
        return ret;
    }
    /**
     * List the group members.
     * @param {string} convId
     * @returns {Promise<MemberInfo[]>}
     */
    listMembers(convId) {
        const ret = wasm.cryptoengine_listMembers(this.__wbg_ptr, convId);
        return ret;
    }
    /**
     * Merge the staged commit after the server accepted it.
     * @param {string} convId
     * @returns {Promise<void>}
     */
    mergePendingCommit(convId) {
        const ret = wasm.cryptoengine_mergePendingCommit(this.__wbg_ptr, convId);
        return ret;
    }
    /**
     * Create an engine. Randomness comes from `crypto.getRandomValues`.
     */
    constructor() {
        const ret = wasm.cryptoengine_new();
        this.__wbg_ptr = ret;
        CryptoEngineFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * The staged commit's exact bytes (for resending after a reload).
     * @param {string} convId
     * @returns {Promise<PendingCommit | null>}
     */
    pendingCommit(convId) {
        const ret = wasm.cryptoengine_pendingCommit(this.__wbg_ptr, convId);
        return ret;
    }
    /**
     * Step 1 of provisioning. The device private key never leaves WASM.
     * @param {string} uid
     * @param {string} deviceId
     * @param {string} createdAt
     * @returns {Promise<PreparedDevice>}
     */
    prepareDevice(uid, deviceId, createdAt) {
        const ret = wasm.cryptoengine_prepareDevice(this.__wbg_ptr, uid, deviceId, createdAt);
        return ret;
    }
    /**
     * Gate 3 (commits) / gate 4 (application messages) + process a message.
     * @param {string} convId
     * @param {Uint8Array} msg
     * @returns {Promise<ProcessedMessage>}
     */
    process(convId, msg) {
        const ret = wasm.cryptoengine_process(this.__wbg_ptr, convId, msg);
        return ret;
    }
    /**
     * Stage a commit removing the given device ids.
     * @param {string} convId
     * @param {string[]} deviceIds
     * @returns {Promise<{ commit: Uint8Array }>}
     */
    removeMembers(convId, deviceIds) {
        const ret = wasm.cryptoengine_removeMembers(this.__wbg_ptr, convId, deviceIds);
        return ret;
    }
    /**
     * Stage a self-update commit (key rotation of this device's leaf).
     * @param {string} convId
     * @returns {Promise<{ commit: Uint8Array }>}
     */
    selfUpdate(convId) {
        const ret = wasm.cryptoengine_selfUpdate(this.__wbg_ptr, convId);
        return ret;
    }
    /**
     * Replace the pinned `uid -> master public key` set. Throws a
     * `ChatlyyCryptoError` on malformed input and keeps the previous set.
     * @param {TrustedMasterKey[]} entries
     */
    setTrustedMasterKeys(entries) {
        const ret = wasm.cryptoengine_setTrustedMasterKeys(this.__wbg_ptr, entries);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
}
if (Symbol.dispose) CryptoEngine.prototype[Symbol.dispose] = CryptoEngine.prototype.free;

/**
 * The private-use LeafNode extension type carrying the master signature.
 * @returns {number}
 */
export function certSignatureExtensionType() {
    const ret = wasm.certSignatureExtensionType();
    return ret;
}

/**
 * The only allowed ciphersuite, by its RFC 9420 name.
 * @returns {string}
 */
export function ciphersuite() {
    let deferred1_0;
    let deferred1_1;
    try {
        const ret = wasm.ciphersuite();
        deferred1_0 = ret[0];
        deferred1_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
    }
}
function __wbg_get_imports() {
    const import0 = {
        __proto__: null,
        __wbg___wbindgen_is_object_4d0b3e7add4a4675: function(arg0) {
            const val = arg0;
            const ret = typeof(val) === 'object' && val !== null;
            return ret;
        },
        __wbg___wbindgen_is_string_025f5a7e962c86ed: function(arg0) {
            const ret = typeof(arg0) === 'string';
            return ret;
        },
        __wbg___wbindgen_string_get_79aced79d7fa0b56: function(arg0, arg1) {
            const obj = arg1;
            const ret = typeof(obj) === 'string' ? obj : undefined;
            var ptr1 = isLikeNone(ret) ? 0 : passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            var len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 1, len1, true);
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 0, ptr1, true);
        },
        __wbg___wbindgen_throw_a69a1cfc42edeaa0: function(arg0, arg1) {
            throw new Error(getStringFromWasm0(arg0, arg1));
        },
        __wbg_getRandomValues_2dd18d196cda08aa: function() { return handleError(function (arg0, arg1) {
            globalThis.crypto.getRandomValues(getArrayU8FromWasm0(arg0, arg1));
        }, arguments); },
        __wbg_get_f60da4b03334108f: function() { return handleError(function (arg0, arg1) {
            const ret = Reflect.get(arg0, arg1);
            return ret;
        }, arguments); },
        __wbg_get_unchecked_d336d9096ad9175f: function(arg0, arg1) {
            const ret = arg0[arg1 >>> 0];
            return ret;
        },
        __wbg_instanceof_Uint8Array_0ac50cdf1cf32205: function(arg0) {
            let result;
            try {
                result = arg0 instanceof Uint8Array;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        },
        __wbg_isArray_8492a18557f65e14: function(arg0) {
            const ret = Array.isArray(arg0);
            return ret;
        },
        __wbg_length_4bae023a3047fb60: function(arg0) {
            const ret = arg0.length;
            return ret;
        },
        __wbg_length_b759258cbcb7eee4: function(arg0) {
            const ret = arg0.length;
            return ret;
        },
        __wbg_length_f910e4387e9c59ad: function(arg0) {
            const ret = arg0.length;
            return ret;
        },
        __wbg_new_12418175a4e88b0d: function(arg0, arg1) {
            const ret = new Error(getStringFromWasm0(arg0, arg1));
            return ret;
        },
        __wbg_new_6c8302ee24a11b7b: function() {
            const ret = new Object();
            return ret;
        },
        __wbg_new_faf1c9a2329cf89c: function() {
            const ret = new Array();
            return ret;
        },
        __wbg_new_from_slice_b5529499a248b8b0: function(arg0, arg1) {
            const ret = new Uint8Array(getArrayU8FromWasm0(arg0, arg1));
            return ret;
        },
        __wbg_now_6ee7c0d30965adb1: function() {
            const ret = Date.now();
            return ret;
        },
        __wbg_prototypesetcall_bbd428f999d16198: function(arg0, arg1, arg2) {
            Uint8Array.prototype.set.call(getArrayU8FromWasm0(arg0, arg1), arg2);
        },
        __wbg_push_21a3ecbc3ed077b5: function(arg0, arg1) {
            const ret = arg0.push(arg1);
            return ret;
        },
        __wbg_reject_4d05f0f5a3f3f8cd: function(arg0) {
            const ret = Promise.reject(arg0);
            return ret;
        },
        __wbg_resolve_7beb272f3dce1fba: function(arg0) {
            const ret = Promise.resolve(arg0);
            return ret;
        },
        __wbg_set_3912bdb7f7ef34c4: function() { return handleError(function (arg0, arg1, arg2) {
            const ret = Reflect.set(arg0, arg1, arg2);
            return ret;
        }, arguments); },
        __wbg_set_name_0f5f4cc236496c53: function(arg0, arg1, arg2) {
            arg0.name = getStringFromWasm0(arg1, arg2);
        },
        __wbindgen_generic_0000000000000001: function(arg0) {
            // Cast intrinsic for `F64 -> Externref`.
            const ret = arg0;
            return ret;
        },
        __wbindgen_generic_0000000000000002: function(arg0, arg1) {
            // Cast intrinsic for `Ref(String) -> Externref`.
            const ret = getStringFromWasm0(arg0, arg1);
            return ret;
        },
        __wbindgen_init_externref_table: function() {
            const table = wasm.__wbindgen_externrefs;
            table.set(0, undefined);
            table.set(1024, undefined);
            table.set(1025, null);
            table.set(1026, true);
            table.set(1027, false);
        },
    };
    return {
        __proto__: null,
        "./chatlyy_crypto_wasm_bg.js": import0,
    };
}

const CryptoEngineFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_cryptoengine_free(ptr, 1));

function addToExternrefTable0(obj) {
    const idx = wasm.__externref_table_alloc();
    wasm.__wbindgen_externrefs.set(idx, obj);
    return idx;
}

function getArrayU8FromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return getUint8ArrayMemory0().subarray(ptr / 1, ptr / 1 + len);
}

let cachedDataViewMemory0 = null;
function getDataViewMemory0() {
    if (cachedDataViewMemory0 === null || cachedDataViewMemory0.buffer.detached === true || (cachedDataViewMemory0.buffer.detached === undefined && cachedDataViewMemory0.buffer !== wasm.memory.buffer)) {
        cachedDataViewMemory0 = new DataView(wasm.memory.buffer);
    }
    return cachedDataViewMemory0;
}

function getStringFromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    if (len <= 12) {
        const mem = getUint8ArrayMemory0();
        const end = ptr + len;
        let str = '';
        let i = ptr;
        for (; i + 4 <= end; i += 4) {
            const a = mem[i], b = mem[i + 1], c = mem[i + 2], d = mem[i + 3];
            if ((a | b | c | d) > 0x7F) break;
            str += String.fromCharCode(a, b, c, d);
        }
        for (; i < end; i++) {
            if (mem[i] > 0x7F) break;
            str += String.fromCharCode(mem[i]);
        }
        if (i === end) return str;
    }
    return decodeText(getUint8ArrayMemory0().subarray(ptr, ptr + len));
}

let cachedUint8ArrayMemory0 = null;
function getUint8ArrayMemory0() {
    if (cachedUint8ArrayMemory0 === null || cachedUint8ArrayMemory0.byteLength === 0) {
        cachedUint8ArrayMemory0 = new Uint8Array(wasm.memory.buffer);
    }
    return cachedUint8ArrayMemory0;
}

function handleError(f, args) {
    try {
        return f.apply(this, args);
    } catch (e) {
        const idx = addToExternrefTable0(e);
        wasm.__wbindgen_exn_store(idx);
        return null;
    }
}

function isLikeNone(x) {
    return x === undefined || x === null;
}

function passStringToWasm0(arg, malloc, realloc) {
    if (realloc === undefined) {
        const buf = cachedTextEncoder.encode(arg);
        const ptr = malloc(buf.length, 1) >>> 0;
        getUint8ArrayMemory0().subarray(ptr, ptr + buf.length).set(buf);
        WASM_VECTOR_LEN = buf.length;
        return ptr;
    }

    let len = arg.length;
    let ptr = malloc(len, 1) >>> 0;

    const mem = getUint8ArrayMemory0();

    let offset = 0;

    for (; offset < len; offset++) {
        const code = arg.charCodeAt(offset);
        if (code > 0x7F) break;
        mem[ptr + offset] = code;
    }
    if (offset !== len) {
        if (offset !== 0) {
            arg = arg.slice(offset);
        }
        ptr = realloc(ptr, len, len = offset + arg.length * 3, 1) >>> 0;
        const view = getUint8ArrayMemory0().subarray(ptr + offset, ptr + len);
        const ret = cachedTextEncoder.encodeInto(arg, view);

        offset += ret.written;
        ptr = realloc(ptr, len, offset, 1) >>> 0;
    }

    WASM_VECTOR_LEN = offset;
    return ptr;
}

function takeFromExternrefTable0(idx) {
    const value = wasm.__wbindgen_externrefs.get(idx);
    wasm.__externref_table_dealloc(idx);
    return value;
}

let cachedTextDecoder = new TextDecoder('utf-8', { ignoreBOM: true });
cachedTextDecoder.decode();
const MAX_SAFARI_DECODE_BYTES = 2146435072;
let numBytesDecoded = 0;
function decodeText(bytes) {
    numBytesDecoded += bytes.length;
    if (numBytesDecoded >= MAX_SAFARI_DECODE_BYTES) {
        cachedTextDecoder = new TextDecoder('utf-8', { ignoreBOM: true });
        cachedTextDecoder.decode();
        numBytesDecoded = bytes.length;
    }
    return cachedTextDecoder.decode(bytes);
}

const cachedTextEncoder = new TextEncoder();

if (!('encodeInto' in cachedTextEncoder)) {
    cachedTextEncoder.encodeInto = function (arg, view) {
        const buf = cachedTextEncoder.encode(arg);
        view.set(buf);
        return {
            read: arg.length,
            written: buf.length
        };
    };
}

let WASM_VECTOR_LEN = 0;

let wasmModule, wasmInstance, wasm;
function __wbg_finalize_init(instance, module) {
    wasmInstance = instance;
    wasm = instance.exports;
    wasmModule = module;
    cachedDataViewMemory0 = null;
    cachedUint8ArrayMemory0 = null;
    wasm.__wbindgen_start();
    return wasm;
}

async function __wbg_load(module, imports) {
    if (typeof Response === 'function' && module instanceof Response) {
        if (!module.ok) {
            throw new Error(`failed to fetch Wasm: ${module.status} ${module.statusText} fetching '${module.url}'`);
        }

        if (typeof WebAssembly.instantiateStreaming === 'function') {
            try {
                return await WebAssembly.instantiateStreaming(module, imports);
            } catch (e) {
                const validResponse = expectedResponseType(module.type);

                if (validResponse && module.headers.get('Content-Type') !== 'application/wasm') {
                    console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", e);

                } else { throw e; }
            }
        }

        const bytes = await module.arrayBuffer();
        return await WebAssembly.instantiate(bytes, imports);
    } else {
        const instance = await WebAssembly.instantiate(module, imports);

        if (instance instanceof WebAssembly.Instance) {
            return { instance, module };
        } else {
            return instance;
        }
    }

    function expectedResponseType(type) {
        switch (type) {
            case 'basic': case 'cors': case 'default': return true;
        }
        return false;
    }
}

function initSync(module) {
    if (wasm !== undefined) return wasm;


    if (module !== undefined) {
        if (Object.getPrototypeOf(module) === Object.prototype) {
            ({module} = module)
        } else {
            console.warn('using deprecated parameters for `initSync()`; pass a single object instead')
        }
    }

    const imports = __wbg_get_imports();
    if (!(module instanceof WebAssembly.Module)) {
        module = new WebAssembly.Module(module);
    }
    const instance = new WebAssembly.Instance(module, imports);
    return __wbg_finalize_init(instance, module);
}

let __wbg_init_promise;
async function __wbg_init(module_or_path) {
    if (wasm !== undefined) return wasm;
    if (__wbg_init_promise === undefined) {
        __wbg_init_promise = __wbg_init_once(module_or_path);
        __wbg_init_promise.catch(() => { __wbg_init_promise = undefined; });
    }
    return __wbg_init_promise;
}

async function __wbg_init_once(module_or_path) {

    if (module_or_path !== undefined) {
        if (Object.getPrototypeOf(module_or_path) === Object.prototype) {
            ({module_or_path} = module_or_path)
        } else {
            console.warn('using deprecated parameters for the initialization function; pass a single object instead')
        }
    }

    if (module_or_path === undefined) {
        module_or_path = new URL('chatlyy_crypto_wasm_bg.wasm', import.meta.url);
    }
    const imports = __wbg_get_imports();

    if (typeof module_or_path === 'string' || (typeof Request === 'function' && module_or_path instanceof Request) || (typeof URL === 'function' && module_or_path instanceof URL)) {
        module_or_path = fetch(module_or_path);
    }

    const { instance, module } = await __wbg_load(await module_or_path, imports);

    return __wbg_finalize_init(instance, module);
}

export { initSync, __wbg_init as default };
