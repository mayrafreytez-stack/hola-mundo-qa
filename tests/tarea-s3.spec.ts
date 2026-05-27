import { test, expect } from '@playwright/test';

test.use({ browserName: 'chromium' });

test('login exitoso', async ({ page }) => {
  await page.goto('https://playground.calidadsinhumo.com/login');

  // Completar credenciales
  await page.locator('input[name="email"], input[type="email"], #email').fill('ana.garcia@ejemplo.com');
  await page.locator('input[name="password"], input[type="password"], #password').fill('Segura2026!');

  // Hacer clic en el botón de iniciar sesión (coincidencias comunes en texto)
  await page.getByRole('button', { name: /iniciar sesión|Iniciar sesión|entrar|Entrar|login|Login/i }).click();

  // Verificar mensaje de éxito
  await expect(page.locator('text=Has iniciado sesión correctamente.')).toBeVisible();
});
