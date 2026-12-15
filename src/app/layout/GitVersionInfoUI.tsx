import { Button } from '../../csuite/button/Button'
import { Frame } from '../../csuite/frame/Frame'
import { IkonOf } from '../../csuite/icons/iconHelpers'

export const GitVersionInfoUI = obs(function GitVersionInfoUI_(p: {}) {
   const theme = cushy.preferences.theme.zValue
   return (
      <Frame // Git/Version info
         align
         line
         base={theme.global.contrast}
         border={theme.global.border}
         roundness={theme.global.roundness}
      >
         <Button line tw='!px-0'>
            <Frame
               //
               tw='pl-1'
               line
               base={
                  cushy.updater.behindCount != 0 || cushy.updater.aheadCount != 0
                     ? { contrast: 0.2, chromaBlend: 25 }
                     : undefined
               }
            >
               <Frame
                  square
                  tw='relative h-full w-full flex-1 '
                  icon={cushy.updater.hasUpdateAvailable ? IKONS.mdiSourceBranchSync : IKONS.mdiSourceBranch}
               >
                  {cushy.updater.hasUpdateAvailable && (
                     <Frame
                        tw='absolute bottom-0.5 right-0.5 h-1.5 w-1.5'
                        roundness={'100%'}
                        dropShadow={theme.global.shadow}
                        base={{ contrast: 0.5, chromaBlend: 100, hue: 180 }}
                     />
                  )}
               </Frame>
               {(cushy.updater.behindCount != 0 || cushy.updater.aheadCount != 0) && (
                  <Frame line tw='flex-1 !gap-0'>
                     {cushy.updater.behindCount}
                     <IkonOf name={IKONS.mdiArrowDownThick} />
                     {cushy.updater.aheadCount}
                     <IkonOf name={IKONS.mdiArrowUpThick} />
                  </Frame>
               )}
            </Frame>
            <div>
               {cushy.updater.activeRemoteName}/{cushy.updater.activeBranchName}
            </div>
            <div tw='pr-1 opacity-70'>{cushy.updater.activeCommitText}</div>
         </Button>
      </Frame>
   )
})
