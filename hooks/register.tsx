import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'
import { SCENE } from './scene.js'

const { theme, problems } = makeColors({
  label: 'Lluvia digital',
  only: 'dark',
  roles: { accent: '#39d353', danger: '#e05454', success: '#9ad46b', warning: '#d2b83a', pro: '#4fc3b0' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#050a06',
        'surface-1': '#09120b',
        'surface-2': '#0d1710',
        'surface-3': '#101c13',
        'text-primary': '#d9f5dd',
        'text-secondary': '#a9d8b0',
        'text-muted': '#86b98e',
      },
    },
  },
})

const BASE: ThemeSetArgs = {
  colors: theme,
  backdrop: { scene: 'lluvia-matrix', glass: { blur: 1, opacity: 0.1 } },
}

const LOOK: ThemeSetArgs = {
  ...BASE,
  style: {
    Text: { fontFamily: ['mono'], fontSize: 14, lineHeight: 22 },
    Heading: { fontFamily: ['mono'], color: '#7dffa0' },
    UserMessage: { backgroundColor: 'surface-2', borderColor: '#1f6b35', borderWidth: 1, radius: 6, padding: 12 },
    AssistantMessage: { backgroundColor: 'surface-1', borderColor: '#164d27', borderWidth: 1, radius: 6, padding: 14 },
    ToolUse: { fontFamily: ['mono'], backgroundColor: 'surface-1', radius: 4, paddingX: 8 },
  },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))
    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }
    let set
    try {
      set = await $.theme.set(LOOK)
    } catch (error) {
      $.ui.log(String(error))
      set = await $.theme.set(BASE)
    }
    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }
    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }
    const { Shader, Svg } = $.ui.resolve(e)
    return (
      <Shader module="./lluvia.ts">
        <Svg source={SCENE} alt="Lluvia de caracteres verdes cayendo sobre fondo negro" />
      </Shader>
    )
  })
}
