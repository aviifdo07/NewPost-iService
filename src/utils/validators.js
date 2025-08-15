export function validateQuestion(f) {
  return Boolean(f.title?.trim() && f.body?.trim() && (f.tags?.length ?? 0) > 0 && f.category)
}

export function validateArticle(f) {
  return Boolean(f.title?.trim() && f.summary?.trim() && f.body?.trim() && (f.tags?.length ?? 0) > 0)
}
