export type Fiche = { fichier: string; titre: string; infos: number; version: number }
export type Vue = { fichier: string; rubrique: number }

declare module 'claude-code' {
  interface PluginState {
    cerveau: { fiches: Shaped<Fiche[]>; vue: Shaped<Vue | null> }
  }
}
