# Referencia local de Cypress 15.16.0

## Entorno

- Revisión `132f7b5864364c11614efba73af8783365fe855a`, rama `refactor`, con el árbol de trabajo limpio al iniciar.
- Cypress 15.16.0 en el paquete instalado, el binario y `package-lock.json`.
- Linux x86_64. Node.js 24.22.3 en el sistema y 22.19.0 incluido en Cypress.
- Electron 37.6.0 en modo headless. Ambas ejecuciones lo muestran como `Electron 138 (headless)`.
- UI con `ui/dev`, perfil `.env.dev` y destino `https://www.saucedemo.com`.
- API con `api/api`, perfil `.env.api` y destino `https://restful-booker.herokuapp.com`.

Para repetir la referencia, usar la misma revisión, instalar las dependencias con `npm ci` y configurar ambos perfiles según el [README](../README.md#-environment-configuration). Ejecutar cada comando por separado.

```bash
npm run test:ui-dev -- --browser electron
npm run test:api -- --browser electron
```

## Resultados

Ejecuciones del 4 de diciembre de 2026. UI se ejecutó de 02:58:29 a 02:58:58 UTC y API de 03:01:11 a 03:01:20 UTC. Ambas terminaron con código de salida `0` y sin reintentos.

| Suite | Spec                                           | Pasaron | Fallaron | Pendientes | Omitidas |
| ----- | ---------------------------------------------- | ------: | -------: | ---------: | -------: |
| UI    | `01_login.ui.cy.js`                            |       6 |        0 |          0 |        0 |
| UI    | `02_products.ui.cy.js`                         |       2 |        0 |          0 |        0 |
| UI    | `03_cart.ui.cy.js`                             |       3 |        0 |          0 |        0 |
| UI    | `04_checkout.ui.cy.js`                         |       1 |        0 |          0 |        0 |
| API   | `booker.api.cy.js` (GET, POST, PATCH y DELETE) |       4 |        0 |          0 |        0 |

## Catálogo visible

Las aserciones de la lista de productos en [el spec de productos](../cypress/e2e/ui_automation/02_products.ui.cy.js) compararon por igualdad exacta los nombres, las descripciones y los precios de los seis productos con [el fixture](../cypress/fixtures/products.json). Los 18 campos coincidieron.

| Producto                          | Nombre   | Descripción | Precio esperado y observado |
| --------------------------------- | -------- | ----------- | --------------------------: |
| Sauce Labs Backpack               | Coincide | Coincide    |                      $29.99 |
| Sauce Labs Bike Light             | Coincide | Coincide    |                       $9.99 |
| Sauce Labs Bolt T-Shirt           | Coincide | Coincide    |                      $15.99 |
| Sauce Labs Fleece Jacket          | Coincide | Coincide    |                      $49.99 |
| Sauce Labs Onesie                 | Coincide | Coincide    |                       $7.99 |
| Test.allTheThings() T-Shirt (Red) | Coincide | Coincide    |                      $15.99 |
