export function assertText(getText, expectedText) {
    getText().then((actualText) => {
        expect(actualText).to.contain(expectedText);
    });
}

export function assertElementTexts(elements, assertTexts) {
    return elements.should(($elements) => {
        const texts = [...$elements].map((element) => element.innerText.trim());
        assertTexts(texts);
    });
}
