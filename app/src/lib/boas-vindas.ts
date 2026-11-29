/**
 * M-B (integração, retomada): saiu de entry-points.ts, que importa o gerador (ficha do onboarding), para a lista de alunos
 * não levar o gerador inteiro só por esta regra. entry-points.ts reexporta.
 */
/** O painel do personal foi aberto vindo do onboarding ou do link de teste? Aceita o nome novo e o antigo do parâmetro. */
export function welcomeRequested(params: { get(name: string): string | null }): boolean {
  return Boolean(params.get("bemvindo") || params.get("boasvindas"));
}
