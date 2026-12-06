class CartPage {
    locators = {
        cartItem: () => cy.get('div[data-test="inventory-item"]'),
        productNames: () => this.locators.cartItem().find('div[data-test="inventory-item-name"]'),
        checkoutButton: () => cy.get('button[id="checkout"]'),
    };

    deleteProductOnCart(product) {
        cy.get('div[class="cart_item_label"]').filter(`:contains(${product})`).find('button').click();
    }

    clickCheckoutButton() {
        this.locators.checkoutButton().click();
    }
}

module.exports = new CartPage();
