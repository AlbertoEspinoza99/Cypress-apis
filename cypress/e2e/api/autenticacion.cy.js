describe("Restful Booker API - Autenticacion", () => {
  it("crea un token de autenticacion",{tags:['@autenticacion','@Todo']}, () => {
    cy.crearTokenAutenticacion().then((tokenAutenticacion) => {
      expect(tokenAutenticacion, "token generado").to.be.a("string").and.not.be.empty;
    });
  });
});
