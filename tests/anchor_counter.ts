import * as anchor from "@coral-xyz/anchor";
import { Program } from "@coral-xyz/anchor";
import { AnchorCounter } from "../target/types/anchor_counter";
import { Keypair } from "@solana/web3.js";
import { assert, expect } from "chai";

describe("anchor_counter", () => {
  // Configure the client to use the local cluster.
  const provider = anchor.AnchorProvider.env()
  anchor.setProvider(provider);

  const user = provider.wallet;
  const randomAcc = new Keypair();
  const counterAcc = new Keypair();

  const program = anchor.workspace.anchorCounter as Program<AnchorCounter>;

  it("Is initialized!", async () => {
    // Add your test here.
    const tx = await program.methods.initialize().accounts({
      counter: counterAcc.publicKey,
      payer: user.publicKey
    }).signers([counterAcc]).rpc();
    console.log("Your transaction signature", tx);
  });

  it("Is increamented!",async () => {
    const tx = await program.methods.increament().accounts({counter: counterAcc.publicKey}).rpc()
    const count = (await program.account.counter.fetch(counterAcc.publicKey)).count;

    expect(count).to.equal(1);
    console.log("Increament tx -> ", tx);
  })

  it("Sets fav num", async() => {
    const tx = await program.methods.setFavNum(2).signers([user.payer]).rpc()

    const [favNumAcc, bump] = anchor.web3.PublicKey.findProgramAddressSync([Buffer.from("favnum"), user.publicKey.toBuffer()], program.programId);
    const favNum = (await program.account.favNum.fetch(favNumAcc)).favNum;

    expect(favNum).to.equal(2);
    console.log("Set fav num tx -> ", tx);
  })

  it("No random user without authority can write data!", async() => {
    try {
      await program.methods.setFavNum(2).signers([randomAcc]).rpc()
    } catch (error) {
      const errorMessage = (error as Error).message;
      assert.isTrue(errorMessage.includes('unknown signer'));
    }
  })
});
