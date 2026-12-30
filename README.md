# Glassfloor balance return

**Solana Devnet test USDC only, including the Main website.** If Glassfloor is down, run the matching return page locally. You still need internet access to Solana Devnet, a compatible desktop wallet extension and some test SOL for fees and possible token account rent. Never enter a recovery phrase or paste a private key.

## Choose the bank that received your deposit

| Website | Bank | Local command | Hosted wallet |
| --- | --- | --- | --- |
| glassfloor.live | GF5 Main | `node return5.mjs main` | [Main GF5](https://exit.glassfloor.live/gf5) |
| dev.glassfloor.live | GF5 Dev | `node return5.mjs dev` | [Dev GF5](https://exit.glassfloor.live/dev5) |
| glassfloor.live | Earlier GF4 Main | `node main.mjs` | [Main GF4](https://exit.glassfloor.live/gf4) |
| dev.glassfloor.live | Earlier GF4 Dev | `node dev.mjs` | [Dev GF4](https://exit.glassfloor.live/dev) |

1. Download the complete release ahead of time. Compare `SHA256SUMS` with a separately trusted release record, then verify every file. Use `sha256sum -c SHA256SUMS` on Linux or `shasum -a 256 -c SHA256SUMS` on macOS. On Windows, use the PowerShell check below. Stop on any mismatch.
2. Install Node.js 24. From the downloaded folder run the command for your bank. No package install or Glassfloor login is required.
3. Open the printed loopback address on the same computer. Connect the linked wallet or a previously designated return wallet. A designated recipient may also need the original controller's public address.
4. Review the bank, destination, amount and fees in your wallet. Approve only the expected Devnet return. Keep the transaction signature and check finality before retrying. Stop the launcher with Ctrl+C.

```powershell
Get-Content -LiteralPath SHA256SUMS | ForEach-Object {
  $digest, $file = $_ -split '  ', 2
  if ((Get-FileHash -LiteralPath $file -Algorithm SHA256 -ErrorAction Stop).Hash -ne $digest) {
    throw "Checksum mismatch for $file"
  }
}
```

The GF5 downloads `gf5.html` and `dev5.html` are byte-for-byte copies of the hosted pages. Opening them directly from disk fails their origin check. The launcher verifies the file, pins it to a temporary local address in memory, hides mobile hand-off and points older-bank links at the website. It does not change the files on disk.

**Only eligible idle cash can be returned.** Games and pending wallet changes must finish first. Restricted rewards remain in the bank. A previously configured GF5 nominee may claim after 90 days of inactivity if eligible. This client cannot change a beneficiary, replace a lost key or settle a game. Solana transfers are public.

## Continue a GF5 settlement

When a final receipt exists, save the public JSON evidence from `https://glassfloor.live/api/funded5/recovery/<id>` or `https://dev.glassfloor.live/api/funded5/recovery/<id>`. Use the 64-character hexadecimal game ID from the receipt. Keep the file for an outage. An available website can supply evidence directly when you pass the ID instead of a filename.

Run the command for the matching bank. With saved evidence, the only service needed for verification is Solana Devnet.

```sh
node gf5-main.mjs ./recovery.json
node gf5-dev.mjs ./recovery.json
```

The keeper verifies the program, bank, board and receipt against finalized chain state. It reports the next operation or `done: true`. It cannot create a missing receipt, change a payout or withdraw funds. By default it reads only. If the game service is down and nobody saved the evidence, the keeper cannot fetch it.

An experienced fee payer can prepare **one unsigned instruction** for external review and submission. For example, use `node gf5-main.mjs ./recovery.json --payer <public-address> --out step-1.json`. Use an independent Devnet fee payer and a new output file per step. Review the decoded `unsignedTransactionBase64` with a compatible wallet before signing. Check for one bank instruction, only the fee payer as signer, and no principal transfer, approval or authority change. The keeper never signs or broadcasts. Check finality before preparing the next step. Repeat the read-only check after a timeout or expired blockhash.

## Earlier GF4 source

The GF4 launchers include their browser code. The original GF4 build, dependency locks, transaction checks and tests remain in **source.zip** and **source.bundle**, revision `ba4406d45f5ea45b6781d1d4c08faaf7b6c9683d`. To inspect that source, run `git clone source.bundle recovery`. Read its README before rebuilding. The clients stop on a bank program mismatch. Obtain a new verified release after any program upgrade.
