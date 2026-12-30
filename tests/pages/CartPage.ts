import { Locator, Page } from '@playwright/test';

export class CartPage {
  constructor(private readonly page: Page) {}

  get heading() { return this.page.getByRole('heading', { name: 'Shopping Cart' }); }
  get itemsHeading() { return this.page.getByRole('heading', { name: 'Cart Items' }); }
  get emptyMessage() { return this.page.getByText('Your cart is empty'); }
  get checkoutButton() { return this.page.getByRole('button', { name: 'Proceed to Checkout' }); }
  get subtotal() { return this.page.locator('#cart-subtotal'); }
  get total() { return this.page.locator('#cart-total'); }
  get count() { return this.page.locator('#cart-count'); }

  item(name: string) { return this.page.locator('.cart-item').filter({ hasText: name }); }
  unitPrice(name: string) { return this.item(name).getByText(/ each$/); }
  quantity(name: string) { return this.item(name).getByRole('spinbutton'); }
  lineTotal(name: string) { return this.item(name).getByText(/^\$\S+$/); }

  async addProduct(name: string, quantity?: number) {
    const card = this.page.locator('.product-card').filter({ hasText: name });
    if (quantity !== undefined) await card.getByRole('spinbutton').fill(String(quantity));
    await card.getByRole('button', { name: 'Add to Cart' }).click();
  }

  async open() {
    await this.page.getByRole('navigation').getByText('Cart').click();
  }

  async openProducts() {
    await this.page.getByRole('navigation').getByText('Products', { exact: true }).click();
  }

  async setQuantity(name: string, quantity: string) {
    await this.quantity(name).fill(quantity);
    await this.quantity(name).press('Tab');
  }

  async typeInQuantity(name: string, text: string) {
    await this.quantity(name).selectText();
    await this.quantity(name).pressSequentially(text);
    await this.quantity(name).press('Tab');
  }

  async stepQuantity(name: string, key: 'ArrowUp' | 'ArrowDown') {
    await this.quantity(name).press(key);
    await this.quantity(name).press('Tab');
  }

  async remove(name: string) {
    await this.item(name).getByRole('button', { name: 'Remove' }).click();
  }

  async amount(price: Locator) {
    return Number((await price.innerText()).replace('$', ''));
  }
}
