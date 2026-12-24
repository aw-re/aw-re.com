export function prefersMarkdown(accept: string) {
  function quality(type: string) {
    let specificity = -1;
    let q = 0;
    for (const part of accept.toLowerCase().split(",")) {
      const [media, ...params] = part.trim().split(";").map((s) => s.trim());
      const rank = media === type ? 2 : media === type.split("/")[0] + "/*" ? 1 : media === "*/*" ? 0 : -1;
      if (rank < 0 || rank < specificity) continue;
      const parameter = params.find((p) => p.startsWith("q="));
      const value = parameter ? Number(parameter.slice(2)) : 1;
      const valid = Number.isFinite(value) && value >= 0 && value <= 1 ? value : 0;
      if (rank > specificity) { specificity = rank; q = valid; }
      else q = Math.max(q, valid);
    }
    return { specificity, q };
  }
  const md = quality("text/markdown");
  const html = quality("text/html");
  return md.specificity === 2 && md.q > 0 && (md.q > html.q || (md.q === html.q && html.specificity < 2));
}
