const MyContract = artifacts.require("MyContract");

contract("MyContract", accounts => {
    it("doit stocker la bonne valeur", async () => {
        const instance = await MyContract.deployed();
        await instance.set(42, {from: accounts[0]});
        const valeur = await instance.get.call();
        assert.equal(valeur, 42,
        "La valeur n'a pas été enregistrée correctement.");
    });
});