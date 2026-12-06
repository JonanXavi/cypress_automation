/// <reference types="Cypress" />
import productListPage from '../../pages/product/plp-page';
import productDetailPage from '../../pages/product/pdp-page';
import * as allure from 'allure-js-commons';
import { assertElementTexts } from '../../utils/assertions';

describe('Products | Product listing and detail pages', () => {
    beforeEach(function () {
        cy.intercept({ resourceType: /xhr|new url|fetch/ }, { log: false });
        cy.login();
        cy.fixture('products').then((products) => {
            this.products = products;
        });

        allure.owner('Jonathan Fernández');
        allure.tags('Products', 'UI');
    });

    it('Displays all available products correctly on the Product Listing Page (PLP)', function () {
        allure.severity('critical');
        allure.description(
            'Verifies that all available products are correctly displayed on the Product Listing Page, including name, price, and image.'
        );

        const productsNames = this.products.map((p) => p.name);
        const productsDetails = this.products.map((p) => p.description);
        const productsPrices = this.products.map((p) => p.price);

        cy.step('Validate that all product names are displayed correctly');
        assertElementTexts(productListPage.locators.productName(), (actualTexts) => {
            expect(actualTexts, 'Product names').to.deep.equal(productsNames);
        });

        cy.step('Validate that all product descriptions are displayed correctly');
        assertElementTexts(productListPage.locators.productDetail(), (actualTexts) => {
            expect(actualTexts, 'Product descriptions').to.deep.equal(productsDetails);
        });

        cy.step('Validate that all product prices are displayed correctly');
        assertElementTexts(productListPage.locators.productPrice(), (actualTexts) => {
            expect(actualTexts, 'Product prices').to.deep.equal(productsPrices);
        });
    });

    it('Displays correct product information on the Product Detail Page (PDP)', function () {
        allure.severity('critical');
        allure.description(
            'Validates that the Product Detail Page shows accurate product information such as name, description, price, and image.'
        );

        const products = this.products;

        products.forEach((product) => {
            cy.step(`Open the Product Detail Page for "${product.name}"`);
            productListPage.clickOnProduct(product.name);

            cy.step('Validate that the product name, description, and price are correct');
            productDetailPage.getProductName().then((actualName) => {
                expect(actualName).to.equal(product.name);
            });

            productDetailPage.getProductDescription().then((actualDescription) => {
                expect(actualDescription).to.equal(product.description);
            });

            productDetailPage.getProductPrice().then((actualPrice) => {
                expect(actualPrice).to.contain(product.price);
            });

            cy.step('Navigate back to the Product Listing Page');
            productDetailPage.clickBackToProductsButton();
        });
    });
});
