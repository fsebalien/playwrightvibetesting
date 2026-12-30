import { test, expect } from './fixtures';
import { CartPage } from './pages/CartPage';
import { CheckoutDetails, CheckoutPage } from './pages/CheckoutPage';

const HUB = 'USB-C Hub 7-in-1';

const TODAY = new Date('2026-12-15T12:00:00');
const LAST_MONTH = '11/26';
const THIS_MONTH = '12/26';

const VALID: CheckoutDetails = {
  firstName: 'Test',
  lastName: 'User',
  address: '1 Test Street',
  city: 'Testville',
  zip: '10001',
  email: 'test@example.com',
  phone: '5550100123',
  card: '4111111111111111',
  expiry: '12/30',
  cvv: '123',
};

const ERRORS = {
  firstName: 'First name is required.',
  lastName: 'Last name is required.',
  email: 'Please enter a valid email address.',
  phone: 'Please enter a valid phone number.',
  card: 'Please enter a valid 16-digit card number.',
  expiry: 'Please enter a valid expiry (MM/YY).',
  cvv: 'Please enter a valid CVV.',
};

type RequiredField = keyof typeof ERRORS;

// Blocked by BUG-011: "Proceed to Checkout" does not respond, so every test in this file stops here.
// Once it is fixed, P01, P02, P03 and E08 pass. The others also need BUG-012, 013, 014 or 015 fixed.
const proceedToCheckout = async (cartPage: CartPage, checkoutPage: CheckoutPage) => {
  await cartPage.checkoutButton.click();
  await expect(checkoutPage.heading).toBeVisible();
};

const expectNoOrder = async (checkoutPage: CheckoutPage) => {
  await expect(checkoutPage.heading).toBeVisible();
  await expect(checkoutPage.confirmationHeading).toBeHidden();
};

const testRejected = (title: string, field: RequiredField, value: string) =>
  test(title, async ({ cartPage, checkoutPage }) => {
    await proceedToCheckout(cartPage, checkoutPage);
    await checkoutPage.fill({ ...VALID, [field]: value });
    await checkoutPage.placeOrder();

    await expect(checkoutPage.fieldErrors).toHaveText([ERRORS[field]]);
    await expectNoOrder(checkoutPage);
  });

test.beforeEach(async ({ page, cartPage }) => {
  await page.clock.setFixedTime(TODAY);
  await cartPage.addProduct(HUB);
  await cartPage.open();
});

test.describe('Checkout: form and order', () => {
  test('CHECKOUT-P01 / CHECKOUT-R03: Proceed to Checkout opens the checkout form', async ({ cartPage, checkoutPage }) => {
    await proceedToCheckout(cartPage, checkoutPage);

    await expect(checkoutPage.placeOrderButton).toBeVisible();
  });

  test('CHECKOUT-P02: Checkout form has all required fields', async ({ cartPage, checkoutPage }) => {
    await proceedToCheckout(cartPage, checkoutPage);

    for (const field of Object.keys(ERRORS) as RequiredField[]) {
      await expect(checkoutPage.label(field)).toBeVisible();
      await expect(checkoutPage.field(field)).toBeEditable();
    }
  });

  test('CHECKOUT-P03: Order with valid details opens the confirmation page', async ({ cartPage, checkoutPage }) => {
    await proceedToCheckout(cartPage, checkoutPage);
    await checkoutPage.fill(VALID);
    await checkoutPage.placeOrder();

    await expect(checkoutPage.confirmationHeading).toBeVisible();
    await expect(checkoutPage.heading).toBeHidden();
  });

  test('CHECKOUT-P04 / CHECKOUT-R07: Confirmation page shows an order reference', async ({ cartPage, checkoutPage }) => {
    await proceedToCheckout(cartPage, checkoutPage);
    await checkoutPage.fill(VALID);
    await checkoutPage.placeOrder();

    await expect(checkoutPage.confirmationHeading).toBeVisible();
    await expect(checkoutPage.orderReference).toHaveText(/^Order TS-\d{6}$/);
  });

  test('CHECKOUT-P05: Confirmation page shows the items and total', async ({ cartPage, checkoutPage }) => {
    const total = await cartPage.total.innerText();
    await proceedToCheckout(cartPage, checkoutPage);
    await checkoutPage.fill(VALID);
    await checkoutPage.placeOrder();

    await expect(checkoutPage.orderDetails).toContainText(`${HUB} × 1`);
    await expect(checkoutPage.orderDetails).toContainText(total);
  });

  test('CHECKOUT-P06: Corrected form is accepted after a rejected attempt', async ({ cartPage, checkoutPage }) => {
    await proceedToCheckout(cartPage, checkoutPage);
    await checkoutPage.fill({ ...VALID, cvv: '12' });
    await checkoutPage.placeOrder();
    await expect(checkoutPage.fieldErrors).toHaveText([ERRORS.cvv]);

    await checkoutPage.fill({ cvv: VALID.cvv });
    await checkoutPage.placeOrder();

    await expect(checkoutPage.confirmationHeading).toBeVisible();
  });

  test('CHECKOUT-E17: Checkout uses a quantity changed just before checkout', async ({ cartPage, checkoutPage }) => {
    await cartPage.setQuantity(HUB, '3');
    await proceedToCheckout(cartPage, checkoutPage);

    await expect(checkoutPage.orderSummary).toContainText(`${HUB} × 3`);
    await expect(checkoutPage.orderSummary).toContainText('$89.22');
  });

  test('CHECKOUT-R01: Checkout order summary lists the cart items and total', async ({ cartPage, checkoutPage }) => {
    const total = await cartPage.total.innerText();
    await proceedToCheckout(cartPage, checkoutPage);

    await expect(checkoutPage.orderSummary).toContainText(HUB);
    await expect(checkoutPage.orderSummary).toContainText(total);
  });

  test('CHECKOUT-R02: Cart is empty after an order is placed', async ({ cartPage, checkoutPage }) => {
    await proceedToCheckout(cartPage, checkoutPage);
    await checkoutPage.fill(VALID);
    await checkoutPage.placeOrder();
    await expect(checkoutPage.confirmationHeading).toBeVisible();

    await cartPage.open();

    await expect(cartPage.emptyMessage).toBeVisible();
    await expect(cartPage.count).toHaveText('0');
  });
});

test.describe('Checkout: empty fields', () => {
  test('CHECKOUT-N01 / CHECKOUT-R06: Checkout rejects an empty form', async ({ cartPage, checkoutPage }) => {
    await proceedToCheckout(cartPage, checkoutPage);
    await checkoutPage.placeOrder();

    await expect(checkoutPage.fieldErrors).toContainText(Object.values(ERRORS));
    await expectNoOrder(checkoutPage);
  });

  testRejected('CHECKOUT-N02: Checkout rejects an empty first name', 'firstName', '');
  testRejected('CHECKOUT-N03: Checkout rejects an empty last name', 'lastName', '');
  testRejected('CHECKOUT-N04: Checkout rejects an empty email', 'email', '');
  testRejected('CHECKOUT-N05: Checkout rejects an empty phone number', 'phone', '');
  testRejected('CHECKOUT-N06: Checkout rejects an empty card number', 'card', '');
  testRejected('CHECKOUT-N07: Checkout rejects an empty expiry date', 'expiry', '');
  testRejected('CHECKOUT-N08: Checkout rejects an empty CVV', 'cvv', '');
  testRejected('CHECKOUT-N16: Checkout rejects a required field containing only spaces', 'firstName', '   ');
});

test.describe('Checkout: email, phone and card number', () => {
  testRejected('CHECKOUT-N09: Checkout rejects an email without an @', 'email', 'notanemail');
  testRejected('CHECKOUT-N10: Checkout rejects an email without a domain', 'email', 'test@');
  testRejected('CHECKOUT-N11: Checkout rejects a phone number with letters', 'phone', 'abcdefghij');
  testRejected('CHECKOUT-N19: Checkout rejects a phone number with symbols', 'phone', '55501001!3');
  testRejected('CHECKOUT-E03: Checkout rejects a phone number of 9 digits', 'phone', '555010012');
  testRejected('CHECKOUT-E04: Checkout rejects a phone number of 11 digits', 'phone', '55501001234');
  testRejected('CHECKOUT-N12: Checkout rejects a card number with letters', 'card', 'abcdabcdabcdabcd');
  testRejected('CHECKOUT-E01: Checkout rejects a card number of 15 digits', 'card', '411111111111111');
  testRejected('CHECKOUT-E02: Checkout rejects a card number of 17 digits', 'card', '41111111111111111');
});

test.describe('Checkout: card expiry', () => {
  testRejected('CHECKOUT-N13: Checkout rejects an expiry date in the wrong format', 'expiry', '2030-12');
  testRejected('CHECKOUT-N14: Checkout rejects an expiry date that is not a date', 'expiry', 'abc');
  testRejected('CHECKOUT-E07: Checkout rejects a card that expired last month', 'expiry', LAST_MONTH);
  testRejected('CHECKOUT-E09 / CHECKOUT-R04: Checkout rejects a card that expired years ago', 'expiry', '01/20');
  testRejected('CHECKOUT-E10: Checkout rejects expiry month 13', 'expiry', '13/30');
  testRejected('CHECKOUT-E11: Checkout rejects expiry month 00', 'expiry', '00/30');

  test('CHECKOUT-N18: Checkout adds the missing slash to an expiry date', async ({ cartPage, checkoutPage }) => {
    await proceedToCheckout(cartPage, checkoutPage);
    await checkoutPage.fill({ ...VALID, expiry: '1230' });
    await expect(checkoutPage.field('expiry')).toHaveValue('12/30');
    await checkoutPage.placeOrder();

    await expect(checkoutPage.confirmationHeading).toBeVisible();
  });

  test('CHECKOUT-E08: Checkout accepts a card that expires this month', async ({ cartPage, checkoutPage }) => {
    await proceedToCheckout(cartPage, checkoutPage);
    await checkoutPage.fill({ ...VALID, expiry: THIS_MONTH });
    await checkoutPage.placeOrder();

    await expect(checkoutPage.confirmationHeading).toBeVisible();
  });
});

test.describe('Checkout: CVV', () => {
  testRejected('CHECKOUT-N15 / CHECKOUT-R05: Checkout rejects a CVV with letters', 'cvv', 'abc');
  testRejected('CHECKOUT-N17 / CHECKOUT-R05: Checkout rejects a CVV with symbols', 'cvv', '12!');
  testRejected('CHECKOUT-E05: Checkout rejects a CVV of 2 digits', 'cvv', '12');
  testRejected('CHECKOUT-E06: Checkout rejects a CVV of 4 digits', 'cvv', '1234');
});
