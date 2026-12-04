/**
 * Widget Agency OS (tenant abmsol).
 * A public_key é pública por desenho.
 * Default de origem: https://chat.abmsol.com.br (override via NEXT_PUBLIC_AGENCYOS_ORIGIN).
 */
export const AGENCYOS_WIDGET_ORIGIN = (
  process.env.NEXT_PUBLIC_AGENCYOS_ORIGIN ?? 'https://chat.abmsol.com.br'
).replace(/\/$/, '')

export const AGENCYOS_PUBLIC_KEY =
  process.env.NEXT_PUBLIC_AGENCYOS_PUBLIC_KEY ??
  'pk_S_kggeJBN6K3Xogqsw7ju4wzFjFNo__L'

export function agencyOsWidgetEnabled() {
  return AGENCYOS_WIDGET_ORIGIN.length > 0 && AGENCYOS_PUBLIC_KEY.length > 0
}

export function agencyOsEmbedSrc() {
  return `${AGENCYOS_WIDGET_ORIGIN}/widget/embed.js`
}
