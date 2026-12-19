const gole = require('@gole-number-system/gole-core');

function convertToGole(input) {
  if (input === null || input === undefined || String(input).trim() === '') {
    return { ok: false, error: 'Input is empty. Please provide a valid decimal number.' };
  }

  const raw = String(input).trim();
  if (!/^[+-]?\d+(\.\d+)?$/.test(raw)) {
    return {
      ok: false,
      error: `Invalid number format: "${raw}". Expected a decimal number (e.g., 123, -45.67).`
    };
  }

  try {
    const num = Number(raw);
    if (!Number.isFinite(num)) {
      return { ok: false, error: `Number is out of finite range: "${raw}".` };
    }

    return {
      ok: true,
      input: raw,
      gole: gole.toGole(raw),
      golePUA: gole.toGolePUA(raw),
      segments: gole.goleSegments(raw),
      parsed: gole.parseDecimal(raw)
    };
  } catch (err) {
    return { ok: false, error: `Conversion failed: ${err.message}` };
  }
}

module.exports = { convertToGole };