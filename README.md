# Cypress API Automation - Restful Booker

Proyecto de automatizacion de APIs con Cypress

La API usada es [Restful Booker](https://restful-booker.herokuapp.com/), un servicio publico para crear, consultar, actualizar y eliminar reservas.

## Tecnologias usadas

- Node.js
- Cypress
- cy.request()
- Mochawesome con `cypress-mochawesome-reporter`
- GitHub Actions

## Estructura del proyecto

```text
.
|-- .github/
|   `-- workflows/
|       `-- api-tests.yml
|-- cypress/
|   |-- e2e/
|   |   `-- api/
|   |       |-- autenticacion.cy.js
|   |       |-- reservas-consultas.cy.js
|   |       |-- reservas-crud.cy.js
|   |       `-- reservas-negativas.cy.js
|   |-- fixtures/
|   |   |-- reserva-creacion.json
|   |   |-- reserva-actualizacion.json
|   |   `-- reserva-actualizacion-parcial.json
|   `-- support/
|       |-- apiReservas.js
|       |-- commands.js
|       `-- e2e.js
|-- cypress.config.js
|-- package.json
`-- README.md
```

## Instalacion

```bash
npm install
```

Si partes desde cero, instala Cypress y el reporter:

```bash
npm install cypress cypress-mochawesome-reporter --save-dev
```

## Variables de entorno

El proyecto no versiona credenciales reales. Para ejecutar localmente, crea un archivo `cypress.env.json` 

```json
{
  "username": "admin",
  "password": "password123"
}
```

`cypress.env.json` esta incluido en `.gitignore` para evitar subir secretos al repositorio.


## Comandos disponibles

```bash
npm run cy:open
npm run cy:run
npm run test:api
npm run report:clean
```

- `cy:open`: abre Cypress en modo interactivo.
- `cy:run`: ejecuta Cypress en modo headless.
- `test:api`: ejecuta solo los specs ubicados en `cypress/e2e/api/`.
- `report:clean`: limpia reportes, screenshots y videos generados.

## Casos API automatizados

- Crear token de autenticacion.
- Consultar lista de reservas.
- Consultar reserva por ID.
- Crear una reserva.
- Consultar la reserva creada.
- Actualizar completamente una reserva con `PUT`.
- Actualizar parcialmente una reserva con `PATCH`.
- Eliminar una reserva.
- Validar `404` al consultar una reserva inexistente.
- Validar `403` al modificar o eliminar sin token.

## Buenas practicas aplicadas

- Uso de `cy.request()` para pruebas API.
- Validacion de status codes, headers y body de respuesta.
- Fixtures para datos de creacion y actualizacion.
- Comando personalizado `cy.crearTokenAutenticacion()`.
- Variables de entorno para usuario y password.
- Sin logs de tokens, passwords ni secretos.
- Specs organizados por responsabilidad.
- Limpieza de reservas creadas durante las pruebas.

## Reporter Mochawesome

Los reportes se generan en:

```text
cypress/reports
```

Ese directorio esta ignorado por Git para evitar subir archivos generados.

## Ejecucion en GitHub Actions

El workflow `.github/workflows/api-tests.yml` ejecuta las pruebas API en:

- `push` sobre `main`
- `pull_request` sobre `main`

El workflow instala dependencias con `npm ci`, ejecuta `npm run test:api` y sube reportes como artifacts si existen.

## Manejo de secretos en GitHub

Configura estos Repository Secrets en GitHub:

```text
CYPRESS_username
CYPRESS_password
```

Cypress detecta las variables con prefijo `CYPRESS_` y las expone como `username` y `password` dentro de las pruebas.
