const SIMILARITY_TOLERANCE = 0.1;

function parseBrazilianNumber(value) {
  const normalized = String(value ?? "")
    .replace(/r\$/gi, "")
    .replace(/\s/g, "");

  if (!/^-?(?:\d{1,3}(?:\.\d{3})+|\d+)(?:,\d+)?$/.test(normalized)) {
    return Number.NaN;
  }

  return Number(normalized.replace(/\./g, "").replace(",", "."));
}

function getInstallmentSignature(value) {
  const text = String(value ?? "").trim();
  if (!text) return null;

  if (/x/i.test(text)) {
    const phases = [];
    const phasePattern =
      /(\d+)\s*x\s*(?:r\$\s*)?((?:\d{1,3}(?:\.\d{3})*|\d+)(?:,\d{1,2})?)/gi;
    let remainder = text;

    for (const match of text.matchAll(phasePattern)) {
      const amount = parseBrazilianNumber(match[2]);
      if (!Number.isFinite(amount)) return null;

      phases.push({ count: Number(match[1]), amount });
      remainder = remainder.replace(match[0], "");
    }

    if (
      phases.length === 0 ||
      !/^[\s+r$]*$/i.test(remainder)
    ) {
      return null;
    }

    return phases;
  }

  // Valores compostos sem etapas claras não são comparados.
  if (text.includes("+")) return null;

  const amount = parseBrazilianNumber(text);
  return Number.isFinite(amount) ? [{ count: null, amount }] : null;
}

function valuesAreSimilar(first, second) {
  if (!Number.isFinite(first) || !Number.isFinite(second)) return false;
  if (first === second) return true;

  const scale = Math.max(Math.abs(first), Math.abs(second));
  return scale > 0 && Math.abs(first - second) / scale <= SIMILARITY_TOLERANCE;
}

function installmentPlansAreSimilar(first, second) {
  if (!first || !second || first.length !== second.length) return false;

  return first.every((phase, index) => {
    const otherPhase = second[index];

    if (!valuesAreSimilar(phase.amount, otherPhase.amount)) return false;

    if (phase.count === null || otherPhase.count === null) {
      return phase.count === otherPhase.count;
    }

    return valuesAreSimilar(phase.count, otherPhase.count);
  });
}

function normalizeAdministrator(value) {
  return String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLocaleLowerCase("pt-BR");
}

function getComparableQuota(row, index) {
  const administrator = normalizeAdministrator(row[1]);
  const entry = parseBrazilianNumber(row[3]);
  const term = parseBrazilianNumber(row[4]);
  const installments = getInstallmentSignature(row[5]);

  if (
    !administrator ||
    !Number.isFinite(entry) ||
    !Number.isFinite(term) ||
    !installments
  ) {
    return null;
  }

  return { index, administrator, entry, term, installments };
}

function quotasAreSimilar(first, second) {
  return (
    first.administrator === second.administrator &&
    valuesAreSimilar(first.entry, second.entry) &&
    valuesAreSimilar(first.term, second.term) &&
    installmentPlansAreSimilar(first.installments, second.installments)
  );
}

export function selectShortestSimilarQuotas(rows) {
  if (!Array.isArray(rows) || rows.length < 2) return rows;

  const comparableQuotas = rows
    .map((row, index) => getComparableQuota(row, index))
    .filter(Boolean)
    .sort(
      (first, second) => first.term - second.term || first.index - second.index,
    );

  const selectedQuotas = [];
  const discardedIndexes = new Set();

  for (const quota of comparableQuotas) {
    const shorterSimilarQuota = selectedQuotas.find((selected) =>
      quotasAreSimilar(quota, selected),
    );

    if (shorterSimilarQuota) {
      discardedIndexes.add(quota.index);
    } else {
      selectedQuotas.push(quota);
    }
  }

  return rows.filter((_, index) => !discardedIndexes.has(index));
}
