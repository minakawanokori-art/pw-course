import { test, expect } from '@playwright/test';

// Group: ${module-code} - ${module-name}
test.describe('AUTH - Authentication', () => {

    // Hook chạy trước mỗi test case: Đi tới trang login
    test.beforeEach(async ({ page }) => {
        // Mở URL trang login quản trị WordPress
        await page.goto('https://pw-practice-dev.playwrightvn.com/wp-admin');
    });

    // Test case: ${case-code}: ${case name}
    test('@AUTH_001: Login fail', async ({ page }) => {
        const invalidUser = 'betterbytes.academy.admin1';
        const invalidPass = 'StrongPass@BetterBytesAcademy1';

        // Step 1: Nhập thông tin không chính xác
        await test.step('Nhập vào thông tin username, password bị sai', async () => {
            // Định vị ô input Username và nhập liệu
            await page.locator('//*[@id="user_login"]').fill(invalidUser);
            // Định vị ô input Password và nhập liệu
            await page.locator('//*[@id="user_pass"]').fill(invalidPass);

            // Web-first Assertion: Tự động đợi và xác nhận giá trị đã được điền vào input
            await expect(page.locator('//*[@id="user_login"]')).toHaveValue(invalidUser);
            await expect(page.locator('//*[@id="user_pass"]')).toHaveValue(invalidPass);
        });

        // Step 2: Thực hiện click Login
        await test.step('Click button login', async () => {
            // Click vào nút đăng nhập
            await page.click('//*[@id="wp-submit"]');
        });

        // Step 3: Kiểm tra thông báo lỗi hiển thị
        await test.step('Hiển thị lỗi thông báo chính xác', async () => {
            const errorNotice = page.locator('#login_error');
            
            // Nội dung lỗi mong đợi theo yêu cầu đề bài
            const expectedError = `The username ${invalidUser} is not registered on this site`;
            
            // Assertion: Đợi thông báo lỗi xuất hiện và chứa nội dung mong muốn
            await expect(errorNotice).toContainText(expectedError);
            // Xác nhận element thông báo lỗi đang hiển thị trên màn hình
            await expect(errorNotice).toBeVisible();
        });
    });

    test('@AUTH_002: Login success', async ({ page }) => {
        const validUser = 'betterbytes.academy.admin';
        const validPass = 'StrongPass@BetterBytesAcademy';

        // Step 1: Nhập tài khoản quản trị đúng
        await test.step('Nhập vào thông tin username, password đúng', async () => {
            await page.locator('//*[@id="user_login"]').fill(validUser);
            await page.locator('//*[@id="user_pass"]').fill(validPass);
        });

        // Step 2: Click đăng nhập
        await test.step('Click button login', async () => {
            await page.click('//*[@id="wp-submit"]');
        });

        // Step 3: Xác nhận đăng nhập thành công và kiểm tra giao diện Dashboard
        await test.step('Kiểm tra chuyển hướng và các phần tử Dashboard', async () => {
            // Web-first Assertion: Chờ cho URL chuyển về trang quản trị /wp-admin
            await expect(page).toHaveURL(/.*wp-admin/);
            
            // Kiểm tra tiêu đề chính (h1) của Dashboard
            await expect(page.locator('h1')).toHaveText('Dashboard');
            
            // Kiểm tra sự xuất hiện của các Widget chính (h2)
            await expect(page.locator('h2:has-text("At a Glance")')).toBeVisible();
            await expect(page.locator('h2:has-text("Activity")')).toBeVisible();
        });
    });
});