// One installation per document, including all independent legacy closures.
window.salaryModules ??= Object.create(null);
if (!window.salaryModules.tariff_patch && !window.salaryModules.failed) {
  window.salaryModules.tariff_patch = 'loading';
  try {
(() => {
  try {
    if (typeof app === 'undefined') return;
    if (typeof ensurePresets === 'function') ensurePresets();

    app.presets = app.presets || {};
    app.presets.gradeRates = app.presets.gradeRates || {};
    app.presets.servicePcts = app.presets.servicePcts || {};

    if (typeof defaults !== 'undefined') defaults.hourlyRate = 320;
    // Release presets are defaults. Rates and percentages entered for a month
    // or remembered by the user must survive restart and archive restoration.
    const rates = app.presets.gradeRates;
    rates['4'] ??= 320;
    rates['5'] ??= 360;
    rates['6'] ??= 400;
    app.presets.servicePcts['4'] ??= 10;

    if (typeof renderPrint === 'function' && !window.__salaryPrintPwaV44) {
      window.__salaryPrintPwaV44 = true;
      const prevRenderPrint = renderPrint;
      renderPrint = function(params, entries, effective, r) {
        prevRenderPrint(params, entries, effective, r);
        const tables = document.querySelectorAll('#printReport table');
        const tbody = tables.length ? tables[tables.length - 1].querySelector('tbody') : null;
        if (!tbody) return;
        const totalRow = Array.from(tbody.querySelectorAll('tr')).find(tr => (tr.cells[0]?.textContent || '').includes('Итого начислено'));
        if (!totalRow) return;
        const moneyFn = typeof money === 'function' ? money : (v => Number(v || 0).toFixed(2) + ' ₽');
        const addRow = (label, value) => {
          if (Math.abs(Number(value || 0)) < 0.005) return;
          const tr = document.createElement('tr');
          tr.innerHTML = `<td>${label}</td><td class="right">${moneyFn(value)}</td>`;
          totalRow.before(tr);
        };
        addRow('Дополнительная премия', r.extraPremium);
        addRow('Праздничные / прочее', effective.holidayBonus);
      };
    }

    const presetNote = Array.from(document.querySelectorAll('.note')).find(n => n.textContent.includes('Пресеты:'));
    if (presetNote) presetNote.innerHTML = '<b>Демо-пресеты:</b> 320, 360 и 400 ₽/ч. Все тарифы и надбавки условные.';

    const footer = document.querySelector('.footer');
    if (footer) footer.textContent = 'SalaryTracker Portfolio Demo · синтетические данные';

    if (typeof saveApp === 'function') saveApp();
    if (typeof updatePresetHints === 'function') updatePresetHints();
    if (typeof writeParams === 'function' && typeof ensureMonth === 'function' && typeof currentMonth !== 'undefined') writeParams(ensureMonth(currentMonth).params);
    if (typeof render === 'function') render();
  } catch (e) {
    console.error('PWA v4.4 migration', e);
  }
})();

    window.salaryModules.tariff_patch = 'ready';
  } catch (error) {
    window.salaryModules.failed = 'tariff_patch';
    const retry = document.createElement('button');
    retry.textContent = 'Ошибка загрузки. Открыть заново';
    retry.onclick = () => location.reload();
    document.body.replaceChildren(retry);
    throw error;
  }
}
