import {test} from '@playwright/test';
//page -> inbuilt fixture
test('browser launching', async ({page}) => {
    await page.goto('https://mail.google.com/mail/u/0/');
})

//headed  -> UI visible to the user
//headless -> UI not visiblenp