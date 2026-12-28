# Chatlyy `crypto-wasm` (OpenMLS 0.10.0 / RFC 9420)

Browser WebAssembly end-to-end encryption engine built on exact-pinned OpenMLS `0.10.0` (`MLS_128_DHKEMX25519_AES128GCM_SHA256_Ed25519`) and leaf extension `0xF001` device certificates signed by each user's Ed25519 master key.

## Toolchain & Pinned Dependencies

- Rust toolchain pinned in `rust-toolchain.toml`: **`1.99.1`** (`minimal` profile, `rustfmt`, `clippy`, `wasm32-unknown-unknown`).
- `Cargo.lock` is committed and enforced with `--locked` in every CI command.
- Single `getrandom = "=0.4.4"` (`features = ["wasm_js"]`) — using `ed25519-dalek = "=3.0.0"` eliminates the dual `getrandom` (`0.2` vs `0.4`) ambiguity.
- `openmls = { version = "=0.10.0", features = ["js"] }`, `openmls_traits = "=0.7.0"`, `openmls_rust_crypto = "=0.7.0"`, `openmls_basic_credential = "=0.7.0"`, `openmls_memory_storage = "=0.7.0"`.
- `sha2 = "=0.11.3"`, `zeroize = "=1.9.2"`, `serde = "=1.0.230"`, `serde_json = "=1.0.157"`.
- `wasm-bindgen = "=0.2.131"`, `js-sys = "=0.3.108"`, `wasm-bindgen-test = "=0.3.81"`, `wasm-bindgen-futures = "=0.4.81"`.

## Layout

- `src/lib.rs` — crate entry and re-exports.
- `src/error.rs` — structured `ErrorCode` values (`ChatlyyCryptoError`).
- `src/limits.rs` — hard input-size bounds checked before copying bytes from JS into WASM memory.
- `src/codec.rs` — deterministic binary state snapshots (`CHLYDEV1` / `CHLYGRP1`) with SHA-256 trailer verification.
- `src/cert.rs` — canonical JSON device certificates, `0xF001` extension parsing, weak-key rejection, `verify_strict()`, and 5-rule `validate_leaf`.
- `src/engine.rs` — isolated per-group `MemoryStorage` (`Drop` zeroization), `Zeroizing<Vec<u8>>` seeds, two-step provisioning, all 4 validation gates (including `update_path_leaf_node()` at Gate 3), atomic rollback, `pendingCommit()`, and `selfUpdate()`.
- `src/wasm.rs` — `Promise`-based `CryptoEngine` JS/TS wrapper with re-entrancy guard and plaintext zeroization.
- `tests/` — 9 native + headless browser test suites (`browser_api`, `cert_extension`, `config`, `csprng`, `errors`, `key_binding`, `lifecycle`, `pending_commit`, `provisioning`).
- `ci/check-versions.py` — fails if `Cargo.lock` drifts from required pinned versions or pulls `getrandom < 0.3`.

## Improvements Applied Over Base Reference

- Constant-time SHA-256 trailer comparison (`constant_time_eq`) in `src/codec.rs`.
- `Swatinem/rust-cache@v2` added to `.github/workflows/build-crypto-wasm.yml` (`workspaces: crypto-wasm`) to cache compiled crates across CI runs.
- TypeScript contract in `src/lib/crypto/engine.ts` aligned with `selfUpdate()` and `pendingCommit()`.

## Verification (GitHub Actions)

This AI Studio container does not include `rustc`, `cargo`, or `wasm-pack`. Push `crypto-wasm/` and `.github/workflows/build-crypto-wasm.yml` to GitHub to run the full pipeline:

1. `cargo metadata --locked` + `python3 ci/check-versions.py`
2. `cargo fmt --check`
3. `cargo clippy --locked --all-targets -- -D warnings` (native + `wasm32-unknown-unknown`)
4. `cargo test --locked`
5. `wasm-pack test --headless --chrome --locked` (plus informational Firefox run)
6. `cargo audit --deny warnings --ignore RUSTSEC-2026-0173`
7. `wasm-pack build --target web --release --out-dir dist -- --locked` + `SHA256SUMS.txt`
