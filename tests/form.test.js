import { Selector } from "testcafe";

fixture('Form Test')
    .page('https://the-internet.herokuapp.com/login');

const usernameInput = Selector('#username');
const passwordInput = Selector('#password');
const loginButton = Selector('button[type="submit"]');
const successMessage = Selector('#flash');

test('User berhasil login form', async t => {
    await t
        .typeText(usernameInput, 'tomsmith')
        .typeText(passwordInput, 'SuperSecretPassword!')
        .click(loginButton)
        .expect(successMessage.innerText).contains('You logged into a secure area!');
});