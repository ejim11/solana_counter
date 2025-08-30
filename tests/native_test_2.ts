// // No imports needed: web3, borsh, pg and more are globally available
// import { PublicKey } from '@solana/web3.js';

// /**
//   * CounterAccount object
//   */
// class CounterAccount {
//    count = 0;
//    constructor(fields: { count: number } | undefined = undefined) {
//      if (fields) {
//        this.count = fields.count;
//      }
//    }
// }

// /**
//   * CounterAccount object schema definition
//   */
// const CounterAccountSchema = new Map([
//    [CounterAccount, { kind: "struct", fields: [["count", "u32"]] }],
// ]);

// describe("Test", () => {
//    it("greet", async () => {

// 		 // Remember to replace this value with your own ！
//      const counterAccountPk = new PublicKey("3EsU9Tg8V186EEaPvfdYmrof996soBNBk8ivbsAxsM6w")
//      // Call the program and the counter accumulates
//      const greetIx = new web3.TransactionInstruction({
//        keys: [
//          {
//            pubkey: counterAccountPk,
//            isSigner: false,
//            isWritable: true,
//          },
//        ],
//        programId: pg.PROGRAM_ID,
//      });

//      //Create transaction
//      const tx = new web3.Transaction();
//      tx.add(greetIx);

//      //Initiate a transaction and obtain the transaction hash
//      const txHash = await web3.sendAndConfirmTransaction(pg.connection, tx, [
//        pg.wallet.keypair,
//      ]);
//      console.log(`Use 'solana confirm -v ${txHash}' to see the logs`);

//      // Get the information of the specified data account
//      const counterAccountOnSolana = await pg.connection.getAccountInfo(
//        counterAccountPk
//      );

//      //Deserialize
//      const deserializedAccountData = borsh.deserialize(
//        CounterAccountSchema,
//        CounterAccount,
//        counterAccountOnSolana.data
//      );

//      // Determine whether the current counter is accumulating
//      assert.equal(deserializedAccountData.count, 4);
//    });
// });
