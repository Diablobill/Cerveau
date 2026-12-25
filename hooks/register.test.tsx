import { expect, mock, test } from 'claude-code/testing'

const PANE = {
  plugin: 'cerveau',
  component: 'Pane',
  requestId: 'cerveau',
  props: {
    title: 'Brain',
    isFocused: false,
    bodyColumns: 40,
    placement: 'dock',
    scroll: { offset: 0, bodyRows: 20 },
    view: {},
  },
} as const

const FICHE = '# Jardin\r\n\r\n## État actuel\r\n- (2026) un\r\n- (2026) deux\r\n\r\n## Décisions\r\n- (2026) trois\r\n'

test('liste les fiches, ouvre une rubrique et revient', async ($, on) => {
  mock.env(on, { USERPROFILE: 'C:/moi' })
  mock.clock(on)
  const entree = (name: string) => ({ name, kind: 'file' as const, size: 1, mtimeMs: 1, isLink: false })
  on('fs.list', () => ({ value: ['INDEX.md', 'journal.md', 'jardin.md', 'x.ps1'].map(entree) }))
  on('fs.read', () => ({ value: FICHE }))
  on('command.register', () => ({ value: { command: 'cerveau' } }))
  let ouvertures = 0
  on('ui.open', () => {
    ouvertures++
    return { value: { isPlaced: true } }
  })
  on('session.start', (_, e) => ({ cwd: e.cwd }))

  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  const ui = await $.ui.mount({ ...PANE, surface: 'desktop' })
  for (let i = 0; i < 50 && !(await ui.find({ key: 'jardin.md' })); i++) await Promise.resolve()

  expect(await ui.find({ type: 'Text', text: /3 facts in 1 note$/ })).toBeDefined()
  await ui.press({ key: 'jardin.md' })
  expect((await ui.find({ type: 'Markdown' }))?.text).toContain('deux')
  await ui.press({ key: 'rubrique-1' })
  expect((await ui.find({ type: 'Markdown' }))?.text).toContain('trois')
  await ui.press({ key: 'retour' })
  expect(await ui.find({ key: 'jardin.md' })).toBeDefined()
  await ui.unmount()

  const bande = await $.ui.mount({
    plugin: 'cerveau',
    component: 'AbovePrompt',
    requestId: 'cerveau',
    surface: 'desktop',
    props: { hasSurvey: false, isCollapsed: false, isWorking: false, maxRows: 12, bodyColumns: 98, scroll: { offset: 0, bodyRows: 16 }, view: {} },
  })
  expect(await bande.find({ type: 'Text', text: /3 facts · Jardin 3/ })).toBeDefined()
  await bande.press({ key: 'ouvrir' })
  expect(ouvertures).toBe(1)
  await bande.unmount()
})

test('en français, sans fiche : invite à installer', { options: { langue: 'fr' } }, async $ => {
  const ui = await $.ui.mount({ ...PANE, surface: 'desktop' })
  expect(await ui.find({ type: 'Text', text: /installe le cerveau/ })).toBeDefined()
  await ui.unmount()
})
