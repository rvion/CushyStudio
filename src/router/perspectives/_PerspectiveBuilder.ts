import type { PropsOf } from '../../csuite/types/PropsOf'
import type * as FL from '../../flexlayout-react'
import type { PanelPersistedJSON } from '../PanelPersistedJSON'
import type { PanelName, Panels } from '../PANELS'

import { hashJSONObjectToNumber } from '../../csuite/hashUtils/hash'
import { getIconAsDataSVG } from '../../csuite/icons/iconStr'
import { panels } from '../PANELS'

type MakeRequire<T, K extends keyof T> = Omit<T, K> & Required<Pick<T, K>>

export class PerspectiveHelper {
   tabset(p: MakeRequire<FL.IJsonTabSetNode, 'children' | 'id'>): FL.IJsonTabSetNode {
      return {
         type: 'tabset',
         ...p,
      }
   }
   borderTabsetTab<const PN extends PanelName>(p: {
      id: string
      panelName: PN
      props: PropsOf<Panels[PN]['widget']>
   }): FL.IJsonTabSetNode {
      return this.borderTabset({
         id: p.id,
         children: [
            this.defineTab({
               panelName: p.panelName,
               props: p.props,
               canClose: false,
            }),
         ],
      })
   }
   borderTabset(p: MakeRequire<FL.IJsonTabSetNode, 'children' | 'id'>): FL.IJsonTabSetNode {
      return {
         type: 'tabset',
         enableDrop: false,
         enableMaximize: false,
         enableSingleTabStretch: true,
         ...p,
      }
   }

   // 🔴 todo: ensure we correctly pass ids there too
   defineTab<const PN extends PanelName>(p: {
      panelName: PN
      props: PropsOf<Panels[PN]['widget']>
      width?: number
      canClose?: boolean
   }): FL.IJsonTabNode {
      const { panelName, props } = p
      const id = `/${panelName}/${hashJSONObjectToNumber(props ?? {})}`
      const panel = panels[panelName]
      const { title } = panel.header(props as any)
      const icon = panel.icon
      const config: PanelPersistedJSON = { $props: props, $store: {}, $temp: {} }
      return {
         id: id,
         type: 'tab',
         name: title,
         config,
         component: p.panelName,
         enableClose: p.canClose ?? true,
         enableRename: false,
         // enableFloat: false,
         // enablePopout: false,
         icon: getIconAsDataSVG(icon),
      }
   }

   getGlobalPerspectiveConfig(): FL.IGlobalAttributes {
      return {
         // tabEnableFloat: false,
         // tabEnablePopout: false,
         splitterSize: 6,
         tabEnableRename: false,
         borderEnableAutoHide: true,
         borderAutoSelectTabWhenClosed: true,
         // tabSetHeaderHeight: 24,
         // tabSetTabStripHeight: 24,
         tabSetEnableSingleTabStretch: true /* 🔴 */,
         // tabSetEnableSingleTabStretch: true,
      }
   }
}

export const perspectiveHelper = new PerspectiveHelper()
