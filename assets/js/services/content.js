(function (IBMty) {
  'use strict';
  async function load(name) {
    const response = await fetch(IBMty.url(`assets/data/${name}.json`), {
      signal: AbortSignal.timeout(8000)
    });
    if (!response.ok) throw new Error(`${name}.json ${response.status}`);
    return response.json();
  }

  function fill(selector, records, template) {
    const container = document.querySelector(selector);
    if (!container) return;
    container.innerHTML = records.map(template).join('');
  }
  IBMty.content = {
    load,
    fill
  };
})((self.IBMty = self.IBMty || {}));
