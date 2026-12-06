# Comparación con la referencia de Cypress 15.16.0

## Entornos comparados

| Dato                        | Referencia local                                | Migración en Docker                                 |
| --------------------------- | ----------------------------------------------- | --------------------------------------------------- |
| Revisión Git                | `132f7b5864364c11614efba73af8783365fe855a`      | `59ed50ee62128171d0380b647e455ddd7c18d3b1`          |
| Cypress (paquete y binario) | 15.16.0                                         | 16.5.0                                              |
| Navegador headless          | Electron 37.6.0, identificado como Electron 138 | Chrome 141.0.7390.107, identificado como Chrome 141 |
| Node.js del entorno         | 24.22.3                                         | 22.21.0                                             |
| Perfiles                    | `ui/dev` y `api/api`                            | `ui/dev` y `api/api`                                |

La [referencia local](referencia-cypress-15.16.0.md) se ejecutó el 4 de diciembre de 2026. La comparación en Docker se ejecutó en Linux x86_64 el 6 de diciembre de 2026. UI se ejecutó de 05:57:43 a 05:58:08 UTC y API de 05:58:08 a 05:58:16 UTC.

Después de [construir la imagen](../README.md#-docker-execution), ejecuté cada servicio por separado y generé el informe común.

```bash
docker compose run --rm tests-ui
docker compose run --rm tests-api
docker compose run --rm report
```

La comprobación usó volúmenes temporales de Docker para compartir los resultados de Allure entre las dos suites y el generador del informe.

## Resultados por spec

| Suite | Spec                                           | Cypress 15.16.0 | Cypress 16.5.0 |
| ----- | ---------------------------------------------- | --------------: | -------------: |
| UI    | `01_login.ui.cy.js`                            |             6/6 |            6/6 |
| UI    | `02_products.ui.cy.js`                         |             2/2 |            2/2 |
| UI    | `03_cart.ui.cy.js`                             |             3/3 |            3/3 |
| UI    | `04_checkout.ui.cy.js`                         |             1/1 |            1/1 |
| API   | `booker.api.cy.js` (GET, POST, PATCH y DELETE) |             4/4 |            4/4 |

En ambas versiones pasaron los 16 casos, sin fallos, omisiones, pendientes ni reintentos. En Docker las dos suites terminaron con código `0` y Allure registró los 16 casos como aprobados en el informe común.

## Catálogo visible

| Campo       | Cypress 15.16.0 | Cypress 16.5.0 | Diferencias |
| ----------- | --------------: | -------------: | ----------: |
| Nombre      |             6/6 |            6/6 |           0 |
| Descripción |             6/6 |            6/6 |           0 |
| Precio      |             6/6 |            6/6 |           0 |

El [spec de productos](../cypress/e2e/ui_automation/02_products.ui.cy.js) comprobó por igualdad exacta los 18 campos visibles. El [fixture](../cypress/fixtures/products.json) es idéntico entre las dos revisiones.
