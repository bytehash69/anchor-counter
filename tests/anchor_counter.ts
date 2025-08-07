import * as anchor from "@coral-xyz/anchor";
import { Program } from "@coral-xyz/anchor";
import { AnchorCounter } from "../target/types/anchor_counter";
import { Keypair } from "@solana/web3.js";
import { expect } from "chai";

describe("anchor_counter", () => {
  // Configure the client to use the local cluster.
  const provider = anchor.AnchorProvider.env()
  anchor.setProvider(provider);

  const program = anchor.workspace.anchorCounter as Program<AnchorCounter>;
  const counterAcc = new Keypair();

  it("Is initialized!", async () => {
    // Add your test here.
    const tx = await program.methods.initialize().accounts({
      counter: counterAcc.publicKey,
      payer: provider.wallet.publicKey
    }).signers([counterAcc]).rpc();
    console.log("Your transaction signature", tx);
  });

  it("It increaments!",async () => {
    const tx = await program.methods.increament().accounts({counter: counterAcc.publicKey}).rpc()
    const count = (await program.account.counter.fetch(counterAcc.publicKey)).count;

    expect(count).to.equal(1);
    console.log("Increament tx -> ", tx)
  })
});
