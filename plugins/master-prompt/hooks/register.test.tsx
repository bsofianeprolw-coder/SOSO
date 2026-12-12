import { expect, test } from 'claude-code/testing'

const BAR = { plugin: 'master-prompt', component: 'AbovePrompt' } as const
const props = { hasSurvey: false, isCollapsed: false, isWorking: false, maxRows: 10 }

for (const surface of ['terminal', 'desktop'] as const) {
  test(`${surface}: bouton Master Prompt et limites`, async ($, on) => {
    on('session.measure', (_, e) => ({ changed: e.changed }))
    await ($.session as any).measure({
      context: {},
      rateLimits: [
        { kind: 'five_hour', percentUsed: 30, resetsAt: '2026-12-12T20:00:00Z' },
        { kind: 'seven_day', percentUsed: 90, resetsAt: '2026-12-15T08:00:00Z' },
      ],
      changed: ['rateLimits'],
    })
    const ui = await $.ui.mount({ ...BAR, surface, props: props as never })
    expect(await ui.find({ type: 'Button' })).toBeDefined()
    await ui.unmount()
  })
}

test('saisie vide : rien n’est envoyé', async ($, on) => {
  const sent: string[] = []
  on('prompt.read', () => ({ value: { text: '   ', cursor: 0 } }) as never)
  on('prompt.submit', (_, e) => {
    sent.push(e.text)
    return { text: e.text }
  })
  const ui = await $.ui.mount({ ...BAR, surface: 'desktop', props: props as never })
  await ui.press({ key: 'master' })
  expect(sent).toEqual([])
  await ui.unmount()
})

test('saisie remplie : Haiku réécrit puis le prompt est envoyé', async ($, on) => {
  const sent: string[] = []
  let asked = ''
  on('prompt.read', () => ({ value: { text: 'crée un perso de jeu', cursor: 20 } }) as never)
  on('model.complete', (_, e) => {
    asked = JSON.stringify(e)
    return { value: { isAnswered: true, text: 'Rôle : …', model: 'haiku' } } as never
  })
  on('ui.status', () => ({ value: undefined }) as never)
  on('prompt.fill', (_, e) => ({ isFilled: true, text: e.text, cursor: 0 }))
  on('prompt.submit', (_, e) => {
    sent.push(e.text)
    return { text: e.text }
  })
  const ui = await $.ui.mount({ ...BAR, surface: 'desktop', props: props as never })
  await ui.press({ key: 'master' })
  expect(asked).toContain('haiku')
  expect(asked).toContain('crée un perso de jeu')
  expect(sent).toEqual(['Rôle : …'])
  await ui.unmount()
})
