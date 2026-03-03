import { test, expect, Page } from '@playwright/test';

test.describe('ACCOUNT - Account', () => {
    let page: Page;

    const adminUser = 'betterbytes.academy.admin';
    const adminPass = 'StrongPass@BetterBytesAcademy';

    // Hook: Đăng nhập Admin một lần duy nhất cho cả file
    test.beforeAll(async ({ browser }) => {
        page = await browser.newPage();
        await page.goto('https://pw-practice-dev.playwrightvn.com/wp-admin/');

        await page.locator('#user_login').fill(adminUser);
        await page.locator('#user_pass').fill(adminPass);
        await page.click('#wp-submit');

        await expect(page.locator('h1')).toHaveText('Dashboard');
    });

    test.afterAll(async () => {
        await page.close();
    });

    test('@ACC_001: Create account with editor permission', async () => {
        const username = 'k21_chi_editor_01'; // Lưu ý đổi tên nếu đã tồn tại
        const email = 'chi_editor_01@gmail.com';
        const password = 'Password@123';

        await test.step('1. Đi tới màn quản lý user', async () => {
            await page.goto('https://pw-practice-dev.playwrightvn.com/wp-admin/users.php');
            await expect(page.locator('h1')).toContainText('Users');
        });

        await test.step('2. Thực hiện thêm mới user: Role Editor', async () => {
            await page.locator('.page-title-action').click();

            await page.locator('#user_login').fill(username);
            await page.locator('#email').fill(email);
            await page.locator('#role').selectOption('editor');

            // Xử lý mật khẩu ổn định
            const generatePwBtn = page.locator('.wp-generate-pw');
            const passInput = page.locator('#pass1-text');

            await generatePwBtn.click();
            try {
                await passInput.waitFor({ state: 'visible', timeout: 3000 });
            } catch (e) {
                await generatePwBtn.click();
                await passInput.waitFor({ state: 'visible', timeout: 5000 });
            }

            await passInput.fill(password);

            // Xác nhận mật khẩu yếu nếu có
            const confirmWeak = page.locator('input[name="pw_weak"]');
            await page.waitForTimeout(1000); 
            if (await confirmWeak.isVisible()) {
                await confirmWeak.check();
            }

            await page.click('#createusersub');
            await expect(page.locator('#message')).toContainText('New user created.');
        });

        await test.step('3. Đăng xuất và kiểm tra quyền Editor', async () => {
            await page.goto('https://pw-practice-dev.playwrightvn.com/wp-login.php?action=logout');
            const logoutLink = page.locator('text=log out');
            if (await logoutLink.isVisible()) { await logoutLink.click(); }

            await page.locator('//*[@id="user_login"]').fill(username);
            await page.locator('#user_pass').fill(password);
            await page.click('#wp-submit');

            const visibleMenus = ['Dashboard', 'Posts', 'Media', 'Pages', 'Comments'];
            for (const menu of visibleMenus) {
                await expect(page.locator(`#adminmenu .menu-name:has-text("${menu}")`)).toBeVisible();
            }
        });
    });

    test('@ACC_002: Create account with subscriber permission', async () => {
        const subUser = 'k21_chi_sub_01';
        const subPass = 'SubPassword@123';

        await test.step('1. Đăng nhập lại Admin', async () => {
            await page.goto('https://pw-practice-dev.playwrightvn.com/wp-login.php');
            await page.locator('#user_login').fill(adminUser);
            await page.locator('#user_pass').fill(adminPass);
            await page.click('#wp-submit');
        });

        await test.step('2. Thực hiện thêm mới user: Role Subscriber', async () => {
            // FIX LỖI DÒNG 102 Ở ĐÂY:
            await page.goto('https://pw-practice-dev.playwrightvn.com/wp-admin/users.php');
            
            await page.locator('.page-title-action').click();
            await page.locator('#user_login').fill(subUser);
            await page.locator('#email').fill('chi_sub_01@test.com');
            await page.locator('#role').selectOption('subscriber');

            const generatePwBtn = page.locator('.wp-generate-pw');
            const passInput = page.locator('#pass1-text');

            await generatePwBtn.click();
            await passInput.waitFor({ state: 'visible' });
            await passInput.fill(subPass);

            const confirmWeak = page.locator('input[name="pw_weak"]');
            await page.waitForTimeout(1000);
            if (await confirmWeak.isVisible()) { await confirmWeak.check(); }

            await page.click('#createusersub');
            await expect(page.locator('#message')).toContainText('New user created.');
        });
    });
});