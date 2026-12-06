/**
 * Clicks a game control by its data-a key. Overheard street scenes open on
 * their own when a town minute passes with no panel open, so on a slow
 * machine one can cover the control the test meant to press. If that
 * happens, close the scene (it then counts as seen) and press again.
 */
export async function gameClick(page, k, timeout = 8000) {
  const target = page.locator('[data-a="' + k + '"]').last(),
    scene = page.locator('[data-a^="sceneseen/"]').last();
  for (let attempt = 0; ; attempt++) {
    if (!k.startsWith("sceneseen/") && (await scene.count()))
      await scene.click({ timeout });
    try {
      await target.click({ timeout: attempt < 2 ? Math.min(timeout, 4000) : timeout });
      return;
    } catch (e) {
      if (attempt >= 2 || !(await scene.count())) {
        if (attempt >= 2) throw e;
        // No scene: give the slow path one full-length try.
        await target.click({ timeout });
        return;
      }
    }
  }
}
