export const cabecerasJson = {
  Accept: "application/json",
  "Content-Type": "application/json",
};

export const cabecerasAceptaJson = {
  Accept: "application/json",
};

export const crearCabecerasAutenticadas = (token) => ({
  ...cabecerasJson,
  Cookie: `token=${token}`,
});

export const validarRespuestaJson = (respuesta) => {
  expect(respuesta.headers).to.have.property("content-type");
  expect(respuesta.headers["content-type"]).to.include("application/json");
};

export const validarEstructuraReserva = (reserva) => {
  expect(reserva).to.include.keys([
    "firstname",
    "lastname",
    "totalprice",
    "depositpaid",
    "bookingdates",
  ]);
  expect(reserva.firstname).to.be.a("string").and.not.be.empty;
  expect(reserva.lastname).to.be.a("string").and.not.be.empty;
  expect(reserva.totalprice).to.be.a("number");
  expect(reserva.depositpaid).to.be.a("boolean");
  expect(reserva.bookingdates).to.include.keys(["checkin", "checkout"]);
};

export const validarReservaCoincideConDatos = (actual, esperado) => {
  expect(actual).to.include({
    firstname: esperado.firstname,
    lastname: esperado.lastname,
    totalprice: esperado.totalprice,
    depositpaid: esperado.depositpaid,
  });
  expect(actual.bookingdates).to.deep.equal(esperado.bookingdates);

  if (Object.prototype.hasOwnProperty.call(esperado, "additionalneeds")) {
    expect(actual.additionalneeds).to.eq(esperado.additionalneeds);
  }
};

export const crearReserva = (datosReserva) => {
  return cy
    .request({
      method: "POST",
      url: "/booking",
      headers: cabecerasJson,
      body: datosReserva,
    })
    .then((respuesta) => {
      expect(respuesta.status).to.eq(200);
      validarRespuestaJson(respuesta);
      expect(respuesta.body).to.include.keys(["bookingid", "booking"]);
      expect(respuesta.body.bookingid).to.be.a("number");
      validarReservaCoincideConDatos(respuesta.body.booking, datosReserva);

      return {
        reservaId: respuesta.body.bookingid,
        reserva: respuesta.body.booking,
      };
    });
};

export const eliminarReserva = (reservaId, token) => {
  return cy.request({
    method: "DELETE",
    url: `/booking/${reservaId}`,
    headers: crearCabecerasAutenticadas(token),
    failOnStatusCode: false,
    log: false,
  });
};

export const limpiarReservas = (reservasParaLimpiar, token) => {
  const idsReservas = reservasParaLimpiar.splice(0);

  if (!token || idsReservas.length === 0) {
  }

  return cy.wrap(idsReservas, { log: false }).each((reservaId) => {
    return eliminarReserva(reservaId, token);
  });
}; 



return undefined;
 
