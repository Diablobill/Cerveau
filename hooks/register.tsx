import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

import type { Fiche, Vue } from '../types'

const PANE = 'cerveau'
const TEXTES = {
  fr: {
    titre: 'Cerveau',
    commande: 'Ouvrir les fiches du Cerveau',
    ouvert: 'Panneau Cerveau ouvert.',
    voir: 'Voir les fiches',
    vide: 'Aucune fiche. Demandez à Claude : « installe le cerveau ».',
    total: (infos: number, n: number) => `${infos} infos dans ${n} fiche${n > 1 ? 's' : ''}`,
    toutes: 'Toutes les fiches',
    rien: 'Rien dans cette rubrique.',
  },
  en: {
    titre: 'Brain',
    commande: 'Open the Brain notes',
    ouvert: 'Brain panel opened.',
    voir: 'See the notes',
    vide: 'No notes yet. Ask Claude: “set up the brain”.',
    total: (infos: number, n: number) => `${infos} facts in ${n} note${n > 1 ? 's' : ''}`,
    toutes: 'All notes',
    rien: 'Nothing in this section.',
  },
}
const fiches = atom({ plugin: 'cerveau', key: 'fiches' } as const, [], { shape: 'fiches-1' })
const vue = atom({ plugin: 'cerveau', key: 'vue' } as const, null, { shape: 'vue-1' })

const compter = (texte: string) => texte.split('\n').filter(l => l.startsWith('- ')).length

/** Découpe une fiche en rubriques « ## … ». */
const rubriques = (texte: string) =>
  texte
    .replace(/\r/g, '')
    .split(/^## /m)
    .slice(1)
    .map(bloc => {
      const fin = bloc.indexOf('\n')
      return fin < 0
        ? { nom: bloc.trim(), corps: '' }
        : { nom: bloc.slice(0, fin).trim(), corps: bloc.slice(fin + 1).trim() }
    })

const dossier = async ($: EngineInterface) =>
  `${(await $.env.get('USERPROFILE')) ?? (await $.env.get('HOME'))}/.claude/cerveau`

/** Relit les fiches modifiées seulement ; n'écrit l'état que s'il change. */
const actualiser = async ($: EngineInterface) => {
  const ici = await dossier($)
  const avant = await read($, fiches)
  const fichiers = (await $.fs.list(ici)).filter(
    f => f.name.endsWith('.md') && f.name !== 'INDEX.md' && f.name !== 'journal.md',
  )
  const apres: Fiche[] = await Promise.all(
    fichiers.map(async f => {
      const connue = avant.find(a => a.fichier === f.name && a.version === f.mtimeMs)
      if (connue) return connue
      const texte = await $.fs.read(`${ici}/${f.name}`)
      const titre = /^# (.+)$/m.exec(texte)?.[1]?.trim() ?? f.name.slice(0, -3)
      return { fichier: f.name, titre, infos: compter(texte), version: f.mtimeMs }
    }),
  )
  apres.sort((a, b) => b.infos - a.infos)
  if (JSON.stringify(apres) !== JSON.stringify(avant)) await update($, fiches, () => apres)
}

/** Texte du bandeau : le total, puis autant de fiches que la largeur en accepte. */
const bandeau = (liste: readonly Fiche[], place: number, mot: string) => {
  let texte = `${liste.reduce((n, f) => n + f.infos, 0)} ${mot}`
  for (const f of liste) {
    const suite = ` · ${f.titre} ${f.infos}`
    if (texte.length + suite.length > place) break
    texte += suite
  }
  return texte
}

const montrer = ($: EngineInterface, v: Vue | null) => update($, vue, () => v)

export const register: Register = (on, options) => {
  const t = options.langue === 'fr' ? TEXTES.fr : TEXTES.en
  const mot = options.langue === 'fr' ? 'infos' : 'facts'

  on('session.start', async ($, e, next) => {
    await $.command.register({ name: 'cerveau', description: t.commande })
    // Dossier illisible un instant : l'ancienne liste reste, nouvel essai au tour suivant.
    const tour = () => void actualiser($).catch(() => undefined)
    tour()
    $.clock.every(15_000, tour)

    return next(e)
  })

  on('command.run', { command: 'cerveau' }, async $ => {
    await $.ui.open({ id: PANE, title: t.titre })

    return { text: t.ouvert }
  })

  // Seul emplacement permanent de l'appli : le haut de l'écran n'est pas ouvert aux plugins,
  // et un panneau non demandé ne s'ouvre pas dans une fenêtre étroite.
  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    const liste = await read($, fiches)
    if (e.props.hasSurvey || liste.length === 0) return next(e)
    const { Box, Text, Button } = $.ui.resolve(e)

    return (
      <Box justifyContent="space-between" alignItems="center" gap={1}>
        <Box gap={1}>
          <Text bold color="claude">{t.titre}</Text>
          <Text>{bandeau(liste, e.props.bodyColumns - 30, mot)}</Text>
        </Box>
        <Button key="ouvrir" label={t.voir} onPress={() => $.ui.open({ id: PANE, title: t.titre })} />
      </Box>
    )
  })

  on('ui.render', { component: 'Pane', requestId: PANE }, async ($, e) => {
    const { Box, Text, Button, Markdown } = $.ui.resolve(e)
    const liste = await read($, fiches)
    const v = await read($, vue)
    const fiche = v && liste.find(f => f.fichier === v.fichier)

    if (!v || !fiche) {
      const total = liste.reduce((n, f) => n + f.infos, 0)
      const max = Math.max(1, ...liste.map(f => f.infos))

      return (
        <Box flexDirection="column" gap={1}>
          <Text dimColor>
            {liste.length === 0 ? t.vide : t.total(total, liste.length)}
          </Text>
          {liste.map(f => (
            <Box key={`ligne-${f.fichier}`} flexDirection="column">
              <Box justifyContent="space-between" alignItems="center" gap={1}>
                <Text>{f.titre}</Text>
                <Button
                  key={f.fichier}
                  label={`${f.infos} ${mot}`}
                  onPress={() => montrer($, { fichier: f.fichier, rubrique: 0 })}
                />
              </Box>
              <Box width="100%" height={0.3} backgroundColor="promptBorder">
                <Box
                  width={`${Math.max(1, Math.round((f.infos / max) * 100))}%`}
                  height={0.3}
                  backgroundColor="claude"
                />
              </Box>
            </Box>
          ))}
        </Box>
      )
    }

    const texte = await $.fs.read(`${await dossier($)}/${fiche.fichier}`).catch(() => '')
    const parties = rubriques(texte)
    const partie = parties[v.rubrique] ?? parties[0]

    return (
      <Box flexDirection="column" gap={1}>
        <Box justifyContent="space-between" alignItems="center" gap={1}>
          <Text bold>{fiche.titre}</Text>
          <Button key="retour" label={t.toutes} onPress={() => montrer($, null)} />
        </Box>
        <Box flexWrap="wrap" gap={1}>
          {parties.map((p, i) => (
            <Button
              key={`rubrique-${i}`}
              label={`${p.nom} (${compter(p.corps)})`}
              variant={p === partie ? 'primary' : 'secondary'}
              onPress={() => montrer($, { fichier: fiche.fichier, rubrique: i })}
            />
          ))}
        </Box>
        {partie?.corps ? <Markdown text={partie.corps} /> : <Text dimColor>{t.rien}</Text>}
      </Box>
    )
  })
}
