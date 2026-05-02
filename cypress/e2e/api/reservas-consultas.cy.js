import {
  cabecerasAceptaJson,
  validarEstructuraReserva,
  validarRespuestaJson,
} from "../../support/apiReservas";

describe("Restful Booker API - Consultas", () => {
  it("consulta la lista de reservas",{tags:['@ListaReserva','@Todo']}, () => {
    cy.request({
      method: "GET",
      url: "/booking",
      headers: cabecerasAceptaJson,
    }).then((respuesta) => {
      expect(respuesta.status).to.eq(200);
      validarRespuestaJson(respuesta);
      expect(respuesta.body).to.be.an("array").and.not.be.empty;
      expect(respuesta.body[0]).to.have.property("bookingid").that.is.a("number");
    });
  });

  it("consulta una reserva por ID",{tags:['@Todo']}, () => {
    cy.request({
      method: "GET",
      url: "/booking",
      headers: cabecerasAceptaJson,
    }).then((respuestaLista) => {
      expect(respuestaLista.status).to.eq(200);
      expect(respuestaLista.body).to.be.an("array").and.not.be.empty;

      const reservaId = respuestaLista.body[0].bookingid;

      cy.request({
        method: "GET",
        url: `/booking/${reservaId}`,
        headers: cabecerasAceptaJson,
      }).then((respuesta) => {
        expect(respuesta.status).to.eq(200);
        validarRespuestaJson(respuesta);
        validarEstructuraReserva(respuesta.body);
      });
    });
  });
});
