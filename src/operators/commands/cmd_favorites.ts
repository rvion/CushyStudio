import { ctx_global } from '../../csuite/command-topic/ctx_global'
import { command } from '../../csuite/commands/Command'
import { Trigger } from '../../csuite/trigger/Trigger'
import { toastInfo } from '../../csuite/utils/toasts'

export const cmd_fav_toggleFavBar = command({
   id: 'fav.toggleFavBar',
   label: 'Toggle FavBar',
   combos: 'mod+b',
   ctx: ctx_global,
   action: () => {
      // cushy.favbar.zFields.visible.toggle()
      toastInfo('yay')
      cushy.layout.hideRowById('left')
      return Trigger.Success
   },
})
