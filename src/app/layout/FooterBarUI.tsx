import { ToggleButtonUI } from '../../csuite/checkbox/InputBoolToggleButtonUI'
import { Frame, type FrameProps } from '../../csuite/frame/Frame'
import { DebugShortcutsFloatingUI } from './DebugShortcutsFloatingUI'
import { GitVersionInfoUI } from './GitVersionInfoUI'

export const FooterBarUI = obs(function FooterBarUI_(p: FrameProps) {
   const theme = cushy.preferences.theme.zValue
   return (
      <Frame
         border={0}
         base={theme.footerbar ?? theme.appbar ?? { contrast: -0.077 }}
         tw='line-clamp-1 flex items-center truncate px-1 py-0.5'
         {...p}
      >
         <ToggleButtonUI
            tw='mr-2'
            tooltip='Show Command Visualizer'
            onValueChange={(next) => (cushy.showCommandHistory = next)}
            value={cushy.showCommandHistory}
            icon={IKONS.mdiKeyboard}
            toggleGroup='footer-conf'
         />

         <div tw='flex-1' />
         {cushy.showCommandHistory && <DebugShortcutsFloatingUI />}
         <GitVersionInfoUI />
      </Frame>
   )
})
