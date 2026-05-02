const mensajeVariableRequerida = (nombre) =>
  `La variable de entorno ${nombre} es obligatoria`;

Cypress.Commands.add("crearTokenAutenticacion", () => {
  return cy.env(["username", "password"]).then(({ username: usuario, password: contrasena }) => {
    expect(usuario, mensajeVariableRequerida("username")).to.be.a("string").and.not.be.empty;
    expect(contrasena, mensajeVariableRequerida("password")).to.be.a("string").and.not.be.empty;

    return cy
      .request({
        method: "POST",
        url: "/auth",
        log: false,
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: {
          username: usuario,
          password: contrasena,
        },
      })
      .then((respuesta) => {
        expect(respuesta.status).to.eq(200);
        expect(respuesta.headers["content-type"]).to.include("application/json");
        expect(respuesta.body)
          .to.have.property("token")
          .that.is.a("string")
          .and.is.not.empty;

        return respuesta.body.token;
      });
  });
});
