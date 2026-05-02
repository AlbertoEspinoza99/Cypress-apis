import {
  cabecerasJson,
  crearReserva,
  limpiarReservas,
} from "../../support/apiReservas";

describe("Restful Booker API - Validaciones negativas", () => {
  let tokenAutenticacion;
  const reservasParaLimpiar = [];

  before(() => {
    cy.crearTokenAutenticacion().then((token) => {
      tokenAutenticacion = token;
    });
  });

  afterEach(() => {
    limpiarReservas(reservasParaLimpiar, tokenAutenticacion);
  });

  it("retorna 404 al consultar una reserva inexistente",{tags:['@Todo']}, () => {
    cy.request({
      method: "GET",
      url: "/booking/999999999",
      failOnStatusCode: false,
    }).then((respuesta) => {
      expect(respuesta.status).to.eq(404);
      expect(respuesta.body).to.match(/not found/i);
    });
  });

  it("rechaza actualizar una reserva sin token", {tags:['@Todo']}, () => {
    cy.fixture("reserva-creacion").then((datosCreacion) => {
      crearReserva(datosCreacion).then(({ reservaId }) => {
        reservasParaLimpiar.push(reservaId);

        cy.fixture("reserva-actualizacion").then((datosActualizacion) => {
          cy.request({
            method: "PUT",
            url: `/booking/${reservaId}`,
            headers: cabecerasJson,
            body: datosActualizacion,
            failOnStatusCode: false,
          }).then((respuesta) => {
            expect(respuesta.status).to.eq(403);
            expect(respuesta.body).to.match(/forbidden/i);
          });
        });
      });
    });
  });

  it("rechaza eliminar una reserva sin token", {tags:['@Todo']}, () => {
    cy.fixture("reserva-creacion").then((datosReserva) => {
      crearReserva(datosReserva).then(({ reservaId }) => {
        reservasParaLimpiar.push(reservaId);

        cy.request({
          method: "DELETE",
          url: `/booking/${reservaId}`,
          failOnStatusCode: false,
        }).then((respuesta) => {
          expect(respuesta.status).to.eq(403);
          expect(respuesta.body).to.match(/forbidden/i);
        });
      });
    });
  });
});
