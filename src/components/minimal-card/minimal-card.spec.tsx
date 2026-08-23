import { expect, it } from 'vitest';

it('loads the built component', () => {
  expect(customElements.get('minimal-card')).toBeDefined();
});
