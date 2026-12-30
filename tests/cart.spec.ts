import { test, expect } from './fixtures';
import { CartPage } from './pages/CartPage';

const HEADPHONES = 'Wireless Headphones';
const HUB = 'USB-C Hub 7-in-1';

const AT_LEAST_ONE = /^[1-9]\d*$/;
const VALID_AMOUNT = /^\$\d+\.\d{2}$/;

const reopenCart = async (cartPage: CartPage) => {
  await cartPage.openProducts();
  await expect(cartPage.heading).toBeHidden();
  await cartPage.open();
};

const expectValidQuantityAndAmounts = async (cartPage: CartPage, product: string) => {
  await expect(cartPage.quantity(product)).toHaveValue(AT_LEAST_ONE);
  await expect(cartPage.lineTotal(product)).toHaveText(VALID_AMOUNT);
  await expect(cartPage.subtotal).toHaveText(VALID_AMOUNT);
  await expect(cartPage.total).toHaveText(VALID_AMOUNT);
};

test.describe('Cart: positive', () => {
  test('CART-P01: Product added from the catalog appears in the cart', async ({ cartPage }) => {
    await cartPage.addProduct(HUB);
    await cartPage.open();

    await expect(cartPage.item(HUB)).toBeVisible();
    await expect(cartPage.quantity(HUB)).toHaveValue('1');
  });

  test('CART-P02: Cart count shows the total number of units', async ({ cartPage }) => {
    await cartPage.addProduct(HEADPHONES);
    await cartPage.addProduct(HUB, 2);

    await expect(cartPage.count).toHaveText('3');
  });

  test('CART-P03: Cart shows the name, unit price, quantity, line total and order total', async ({ cartPage }) => {
    await cartPage.addProduct(HUB);
    await cartPage.open();

    await expect(cartPage.item(HUB)).toBeVisible();
    await expect(cartPage.quantity(HUB)).toHaveValue('1');
    await expect(cartPage.total).toHaveText(VALID_AMOUNT);
    await expect(cartPage.unitPrice(HUB)).toHaveText('$29.74 each');
    await expect(cartPage.lineTotal(HUB)).toHaveText('$29.74');
  });

  test('CART-P04: Line total is the unit price times the quantity', async ({ cartPage }) => {
    await cartPage.addProduct(HUB, 2);
    await cartPage.open();

    await expect(cartPage.lineTotal(HUB)).toHaveText('$59.48');
  });

  test('CART-P05: Subtotal adds up all line totals', async ({ cartPage }) => {
    await cartPage.addProduct(HEADPHONES);
    await cartPage.addProduct(HUB, 2);
    await cartPage.open();

    await expect(cartPage.subtotal).toHaveText('$131.47');
  });

  test('CART-P06 / CART-R03: Line total, subtotal and order total update when the quantity changes', async ({ cartPage }) => {
    await cartPage.addProduct(HEADPHONES);
    await cartPage.open();
    const totalBefore = await cartPage.amount(cartPage.total);

    await cartPage.setQuantity(HEADPHONES, '3');

    await expect(cartPage.total).toHaveText(`$${(totalBefore + 143.98).toFixed(2)}`);
    await expect(cartPage.lineTotal(HEADPHONES)).toHaveText('$215.97');
    await expect(cartPage.subtotal).toHaveText('$215.97');
  });

  test('CART-P07: Quantity can be increased by one', async ({ cartPage }) => {
    await cartPage.addProduct(HUB);
    await cartPage.open();

    await cartPage.stepQuantity(HUB, 'ArrowUp');

    await expect(cartPage.quantity(HUB)).toHaveValue('2');
    await expect(cartPage.count).toHaveText('2');
  });

  test('CART-P08: Quantity can be decreased by one', async ({ cartPage }) => {
    await cartPage.addProduct(HUB, 2);
    await cartPage.open();

    await cartPage.stepQuantity(HUB, 'ArrowDown');

    await expect(cartPage.quantity(HUB)).toHaveValue('1');
    await expect(cartPage.count).toHaveText('1');
  });

  test('CART-P09: Removing an item leaves the other items in the cart', async ({ cartPage }) => {
    await cartPage.addProduct(HEADPHONES);
    await cartPage.addProduct(HUB);
    await cartPage.open();
    await expect(cartPage.item(HEADPHONES)).toBeVisible();

    await cartPage.remove(HEADPHONES);

    await expect(cartPage.item(HEADPHONES)).toBeHidden();
    await expect(cartPage.item(HUB)).toBeVisible();
  });

  test('CART-P10: Totals update when an item is removed', async ({ cartPage }) => {
    await cartPage.addProduct(HEADPHONES);
    await cartPage.addProduct(HUB);
    await cartPage.open();

    await cartPage.remove(HEADPHONES);

    await expect(cartPage.itemsHeading).toHaveText('Cart Items (1)');
    await expect(cartPage.subtotal).toHaveText('$29.74');
  });

  test('CART-P11: Removing the last item shows the empty cart message', async ({ cartPage }) => {
    await cartPage.addProduct(HUB);
    await cartPage.open();

    await cartPage.remove(HUB);

    await expect(cartPage.emptyMessage).toBeVisible();
    await expect(cartPage.total).toBeHidden();
  });

  test('CART-P12: Cart is kept while moving between pages', async ({ cartPage }) => {
    await cartPage.addProduct(HUB);
    await cartPage.open();

    await reopenCart(cartPage);

    await expect(cartPage.item(HUB)).toBeVisible();
    await expect(cartPage.quantity(HUB)).toHaveValue('1');
  });

  test('CART-P13: Adding the same product twice adds up the quantity', async ({ cartPage }) => {
    await cartPage.addProduct(HUB);
    await cartPage.addProduct(HUB);
    await cartPage.open();

    await expect(cartPage.quantity(HUB)).toHaveValue('2');
    await expect(cartPage.count).toHaveText('2');
  });
});

test.describe('Cart: negative', () => {
  test('CART-N01 / CART-R02: Cart rejects a negative quantity', async ({ cartPage }) => {
    await cartPage.addProduct(HUB);
    await cartPage.open();

    await cartPage.setQuantity(HUB, '-1');
    await reopenCart(cartPage);

    await expectValidQuantityAndAmounts(cartPage, HUB);
  });

  test('CART-N02: Cart rejects a blank quantity', async ({ cartPage }) => {
    await cartPage.addProduct(HUB);
    await cartPage.open();

    await cartPage.setQuantity(HUB, '');
    await reopenCart(cartPage);

    await expectValidQuantityAndAmounts(cartPage, HUB);
  });

  test('CART-N04: Negative quantity of one product does not make another product cheaper', async ({ cartPage }) => {
    await cartPage.addProduct(HEADPHONES);
    await cartPage.addProduct(HUB, -1);
    await cartPage.open();

    await expect.poll(() => cartPage.amount(cartPage.subtotal)).toBeGreaterThanOrEqual(71.99);
  });

  test('CART-N05: Cart rejects letters in the quantity field', async ({ cartPage }) => {
    await cartPage.addProduct(HUB);
    await cartPage.open();

    await cartPage.typeInQuantity(HUB, 'abc');
    await reopenCart(cartPage);

    await expectValidQuantityAndAmounts(cartPage, HUB);
  });

  test('CART-N06: Emptied cart cannot be checked out', async ({ cartPage }) => {
    await cartPage.addProduct(HUB);
    await cartPage.open();
    await expect(cartPage.checkoutButton).toBeVisible();

    await cartPage.remove(HUB);

    await expect(cartPage.item(HUB)).toBeHidden();
    await expect(cartPage.checkoutButton).toBeHidden();
  });
});

test.describe('Cart: edge', () => {
  test('CART-E01: Quantity stops at 1 when decreased', async ({ cartPage }) => {
    await cartPage.addProduct(HUB);
    await cartPage.open();

    await cartPage.stepQuantity(HUB, 'ArrowDown');

    await expect(cartPage.quantity(HUB)).toHaveValue('1');
  });

  test('CART-E02: Cart rejects a quantity of zero', async ({ cartPage }) => {
    await cartPage.addProduct(HUB);
    await cartPage.open();

    await cartPage.setQuantity(HUB, '0');
    await reopenCart(cartPage);

    await expect(cartPage.quantity(HUB)).toHaveValue(AT_LEAST_ONE);
  });

  test('CART-E03: Cart that was never used shows the empty message', async ({ cartPage }) => {
    await cartPage.open();

    await expect(cartPage.emptyMessage).toBeVisible();
  });

  test('CART-E04: Cart is empty in a new browser session', async ({ restartBrowser }) => {
    const firstSession = new CartPage(await restartBrowser());
    await firstSession.addProduct(HUB);
    await firstSession.open();
    await expect(firstSession.item(HUB)).toBeVisible();

    const newSession = new CartPage(await restartBrowser());
    await newSession.open();

    await expect(newSession.emptyMessage).toBeVisible();
  });
});

test.describe('Cart: regression', () => {
  test('CART-R01: Cart applies the full discount percentage', async ({ cartPage }) => {
    await cartPage.addProduct(HEADPHONES);
    await cartPage.open();

    await expect(cartPage.unitPrice(HEADPHONES)).toHaveText('$71.99 each');
    await expect(cartPage.lineTotal(HEADPHONES)).toHaveText('$71.99');
    await expect(cartPage.subtotal).toHaveText('$71.99');
  });
});
