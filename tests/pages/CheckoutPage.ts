import { Page } from '@playwright/test';

const FIELDS = {
  firstName: { id: '#co-firstname', label: /^First Name/ },
  lastName: { id: '#co-lastname', label: /^Last Name/ },
  address: { id: '#co-address', label: /^Address/ },
  city: { id: '#co-city', label: /^City/ },
  zip: { id: '#co-zip', label: /^ZIP Code/ },
  email: { id: '#co-email', label: /^Email Address/ },
  phone: { id: '#co-phone', label: /^Phone Number/ },
  card: { id: '#co-card', label: /^Card Number/ },
  expiry: { id: '#co-expiry', label: /^Expiry/ },
  cvv: { id: '#co-cvv', label: /^CVV/ },
};

type FieldName = keyof typeof FIELDS;

export type CheckoutDetails = Record<FieldName, string>;

export class CheckoutPage {
  constructor(private readonly page: Page) {}

  get heading() { return this.page.getByRole('heading', { name: 'Checkout', exact: true }); }
  get placeOrderButton() { return this.page.getByRole('button', { name: 'Place Order' }); }
  get fieldErrors() { return this.page.getByText(/ is required\.$|^Please enter a valid /).filter({ visible: true }); }
  get orderSummary() { return this.page.locator('.checkout-order-panel'); }
  get confirmationHeading() { return this.page.getByRole('heading', { name: /^Order (Placed|Confirmed)!$/ }); }
  get orderReference() { return this.page.getByText(/^Order #?TS-/); }
  get orderDetails() { return this.page.locator('#confirm-summary'); }

  field(name: FieldName) { return this.page.locator(FIELDS[name].id); }
  label(name: FieldName) { return this.page.getByText(FIELDS[name].label); }

  async fill(details: Partial<CheckoutDetails>) {
    for (const [name, value] of Object.entries(details)) {
      await this.field(name as FieldName).fill(value);
    }
  }

  async placeOrder() {
    await this.placeOrderButton.click();
  }
}
