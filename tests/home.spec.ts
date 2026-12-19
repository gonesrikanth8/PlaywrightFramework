import { test } from '../fixtures/test.fixture';

const navigationLinkNames = [
  'Home',
  'Products',
  'Cart',
  'Signup / Login',
  'Test Cases',
  'API Testing',
  'Video Tutorials',
  'Contact us',
];

test('displays all Automation Exercise homepage navigation links', async ({ homeFlow }) => {
  await homeFlow.openHomepage();
  await test.step('Verify all header navigation links are visible', async () => {
    for (const linkName of navigationLinkNames) {
      await homeFlow.ensureNavigationLinkVisible(linkName);
    }
  });
});
