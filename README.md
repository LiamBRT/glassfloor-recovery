# Glassfloor balance return

**Solana Devnet test USDC only.** Run a local copy if the game service is down. The launcher has no package installation step. The browser needs an internet connection to Solana and a compatible wallet extension. Never enter a recovery phrase or paste a private key.

1. Download the repository and verify the launcher against SHA256SUMS and a separately trusted release record.
2. With Node.js 24 installed, run **node main.mjs** for glassfloor.live or **node dev.mjs** for dev.glassfloor.live.
3. Open the printed loopback address in a wallet-enabled desktop browser. Confirm the profile, receiving account, amount and transaction in your wallet. Stop the launcher with Ctrl+C when finished.

Only eligible idle cash can be returned. Restricted rewards remain in the bank. An active room must settle first. A previously configured nominee can receive eligible funds after the bank's inactivity period. This client cannot change the beneficiary, resolve a lost key or settle a game. Solana transfers are public and may require test SOL for fees and account rent.

### Source and verification

The two JavaScript launchers include their browser code. The full independent build, dependency locks, transaction checks and tests are in **source.zip** and **source.bundle**, revision 4891210cd8806542c2ac2eff191f23f36941b409. To inspect the Git source, run **git clone source.bundle recovery**. Read its README before rebuilding. The client stops on a bank program mismatch. Obtain a new verified release after any program upgrade.
