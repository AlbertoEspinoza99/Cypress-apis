import {
  cabecerasAceptaJson,
  crearCabecerasAutenticadas,
  crearReserva,
  limpiarReservas,
  validarReservaCoincideConDatos,
  validarRespuestaJson,
} from "../../support/apiReservas";

describe("Restful Booker API - Gestion de reservas", () => {
  let tokenAutenticacion;
  let reservasParaLimpiar = [];

  before(() => {
    cy.crearTokenAutenticacion().then((token) => {
      tokenAutenticacion = token;
    });
  });

  afterEach(() => {
    limpiarReservas(reservasParaLimpiar, tokenAutenticacion);
  });

  it("crea una reserva",{tags:['@Todo']}, () => {
    cy.fixture("reserva-creacion").then((datosReserva) => {
      crearReserva(datosReserva).then(({ reservaId, reserva }) => {
        reservasParaLimpiar.push(reservaId);
        validarReservaCoincideConDatos(reserva, datosReserva);
      });
    });
  });

  it("consulta la reserva creada", {tags:['@Todo']}, () => {
    cy.fixture("reserva-creacion").then((datosReserva) => {
      crearReserva(datosReserva).then(({ reservaId }) => {
        reservasParaLimpiar.push(reservaId);

        cy.request({
          method: "GET",
          url: `/booking/${reservaId}`,
          headers: cabecerasAceptaJson,
        }).then((respuesta) => {
          expect(respuesta.status).to.eq(200);
          validarRespuestaJson(respuesta);
          validarReservaCoincideConDatos(respuesta.body, datosReserva);
        });
      });
    });
  });

  it("actualiza completamente una reserva con PUT", {tags:['@Todo']}, () => {
    cy.fixture("reserva-creacion").then((datosCreacion) => {
      crearReserva(datosCreacion).then(({ reservaId }) => {
        reservasParaLimpiar.push(reservaId);

        cy.fixture("reserva-actualizacion").then((datosActualizacion) => {
          cy.request({
            method: "PUT",
            url: `/booking/${reservaId}`,
            headers: crearCabecerasAutenticadas(tokenAutenticacion),
            body: datosActualizacion,
          }).then((respuesta) => {
            expect(respuesta.status).to.eq(200);
            validarRespuestaJson(respuesta);
            validarReservaCoincideConDatos(respuesta.body, datosActualizacion);
          });
        });
      });
    });
  });

  it("actualiza parcialmente una reserva con PATCH", {tags:['@Todo']}, () => {
    cy.fixture("reserva-creacion").then((datosCreacion) => {
      crearReserva(datosCreacion).then(({ reservaId }) => {
        reservasParaLimpiar.push(reservaId);

        cy.fixture("reserva-actualizacion-parcial").then((datosParciales) => {
          cy.request({
            method: "PATCH",
            url: `/booking/${reservaId}`,
            headers: crearCabecerasAutenticadas(tokenAutenticacion),
            body: datosParciales,
          }).then((respuesta) => {
            expect(respuesta.status).to.eq(200);
            validarRespuestaJson(respuesta);
            expect(respuesta.body).to.include(datosParciales);
            expect(respuesta.body.depositpaid).to.eq(datosCreacion.depositpaid);
            expect(respuesta.body.bookingdates).to.deep.equal(datosCreacion.bookingdates);
          });
        });
      });
    });
  });

  it("elimina una reserva", {tags:['@Todo']}, () => {
    cy.fixture("reserva-creacion").then((datosReserva) => {
      crearReserva(datosReserva).then(({ reservaId }) => {
        reservasParaLimpiar.push(reservaId);

        cy.request({
          method: "DELETE",
          url: `/booking/${reservaId}`,
          headers: crearCabecerasAutenticadas(tokenAutenticacion),
        }).then((respuestaEliminacion) => {
          expect(respuestaEliminacion.status).to.eq(201);
          reservasParaLimpiar = reservasParaLimpiar.filter((id) => id !== reservaId);

          cy.request({
            method: "GET",
            url: `/booking/${reservaId}`,
            failOnStatusCode: false,
          }).then((respuestaConsulta) => {
            expect(respuestaConsulta.status).to.eq(404);
            expect(respuestaConsulta.body).to.match(/not found/i);
          });
        });
      });
    });
  });
});
