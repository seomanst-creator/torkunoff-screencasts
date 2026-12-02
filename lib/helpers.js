// lib/helpers.js
// Synthetic smooth cursor, click ripples, callout highlights, privacy blur, and smart waits

async function waitReady(page, selector = null) {
  try {
    await page.waitForLoadState('networkidle', { timeout: 10000 });
  } catch (_) {}
  await page.evaluate(async () => {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }
  });
  if (selector) {
    try {
      await page.locator(selector).first().waitFor({ state: 'visible', timeout: 8000 });
    } catch (_) {}
  }
}

async function hideClutter(page) {
  await page.addStyleTag({
    content: `
      [class*="cookie"], [id*="cookie"], [class*="consent"],
      [class*="jivo"], [id*="jivo"], [class*="carrotquest"],
      [class*="bitrix"], [class*="chat-widget"] {
        display: none !important;
        opacity: 0 !important;
        pointer-events: none !important;
      }
    `
  });
}

async function injectCursor(page) {
  await page.evaluate(() => {
    if (document.getElementById('pw-fake-cursor')) return;
    const style = document.createElement('style');
    style.innerHTML = `
      #pw-fake-cursor {
        position: fixed;
        top: 0; left: 0;
        width: 24px; height: 24px;
        border-radius: 50%;
        background: rgba(15, 23, 42, 0.78);
        border: 2.5px solid #ffffff;
        box-shadow: 0 4px 12px rgba(0,0,0,0.35);
        pointer-events: none;
        z-index: 2147483647;
        transform: translate(-50%, -50%);
        transition: transform 0.08s ease-out;
      }
      .pw-ripple {
        position: fixed;
        width: 20px; height: 20px;
        border-radius: 50%;
        border: 3px solid #2563eb;
        background: rgba(37, 99, 235, 0.25);
        pointer-events: none;
        z-index: 2147483646;
        transform: translate(-50%, -50%) scale(0.5);
        animation: pwRippleAnim 0.55s ease-out forwards;
      }
      @keyframes pwRippleAnim {
        to { transform: translate(-50%, -50%) scale(2.8); opacity: 0; }
      }
      .pw-highlight-box {
        position: fixed;
        pointer-events: none;
        z-index: 2147483645;
        border-radius: 8px;
        box-sizing: border-box;
        transition: all 0.25s ease;
      }
      .pw-highlight-badge {
        position: absolute;
        top: -28px; left: 0;
        padding: 3px 8px;
        border-radius: 6px;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        font-size: 12px;
        font-weight: 700;
        color: #ffffff;
        white-space: nowrap;
        box-shadow: 0 2px 8px rgba(0,0,0,0.25);
      }
    `;
    document.head.appendChild(style);
    const cursor = document.createElement('div');
    cursor.id = 'pw-fake-cursor';
    document.body.appendChild(cursor);

    window.addEventListener('mousemove', (e) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
    }, true);

    window.addEventListener('mousedown', (e) => {
      cursor.style.transform = 'translate(-50%, -50%) scale(0.82)';
      const r = document.createElement('div');
      r.className = 'pw-ripple';
      r.style.left = e.clientX + 'px';
      r.style.top = e.clientY + 'px';
      document.body.appendChild(r);
      setTimeout(() => r.remove(), 600);
    }, true);

    window.addEventListener('mouseup', () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(1)';
    }, true);
  });
}

async function smoothMove(page, x, y, steps = 25) {
  await page.mouse.move(x, y, { steps });
}

async function smoothClick(page, selectorOrPoint, pauseAfterMs = 1000) {
  if (typeof selectorOrPoint === 'string') {
    const loc = page.locator(selectorOrPoint).first();
    try {
      await loc.waitFor({ state: 'visible', timeout: 6000 });
      const box = await loc.boundingBox();
      if (box) {
        const cx = box.x + box.width / 2;
        const cy = box.y + box.height / 2;
        await smoothMove(page, cx, cy, 25);
        await page.waitForTimeout(200);
        await page.mouse.click(cx, cy);
      }
    } catch (_) {}
  } else if (selectorOrPoint && typeof selectorOrPoint.x === 'number') {
    await smoothMove(page, selectorOrPoint.x, selectorOrPoint.y, 25);
    await page.waitForTimeout(200);
    await page.mouse.click(selectorOrPoint.x, selectorOrPoint.y);
  }
  if (pauseAfterMs > 0) await page.waitForTimeout(pauseAfterMs);
}

async function smoothScroll(page, totalDeltaY = 800, steps = 20, stepDelayMs = 45) {
  const stepY = totalDeltaY / steps;
  for (let i = 0; i < steps; i++) {
    await page.mouse.wheel(0, stepY);
    await page.waitForTimeout(stepDelayMs);
  }
}

async function highlightElement(page, selector, label = '', color = '#dc2626', durationMs = 2200) {
  const id = 'pw-hl-' + Math.floor(Math.random() * 100000);
  await page.evaluate(({ selector, label, color, id }) => {
    const el = document.querySelector(selector);
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const box = document.createElement('div');
    box.id = id;
    box.className = 'pw-highlight-box';
    box.style.left = (rect.left - 6) + 'px';
    box.style.top = (rect.top - 6) + 'px';
    box.style.width = (rect.width + 12) + 'px';
    box.style.height = (rect.height + 12) + 'px';
    box.style.border = `3px solid ${color}`;
    box.style.background = `${color}18`;
    if (label) {
      const badge = document.createElement('div');
      badge.className = 'pw-highlight-badge';
      badge.style.background = color;
      badge.textContent = label;
      box.appendChild(badge);
    }
    document.body.appendChild(box);
  }, { selector, label, color, id });

  if (durationMs > 0) {
    await page.waitForTimeout(durationMs);
    await page.evaluate((id) => {
      const el = document.getElementById(id);
      if (el) el.remove();
    }, id);
  }
}

async function blurElement(page, selector) {
  await page.evaluate((selector) => {
    document.querySelectorAll(selector).forEach((el) => {
      el.style.filter = 'blur(8px)';
    });
  }, selector);
}

module.exports = {
  waitReady,
  hideClutter,
  injectCursor,
  smoothMove,
  smoothClick,
  smoothScroll,
  highlightElement,
  blurElement,
};
