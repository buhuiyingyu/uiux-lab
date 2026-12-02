import {
  TooltipProvider,
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from './tooltip'
import { Button } from '../button/button'
export function TooltipExample() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger render={<Button variant="outline" />}>
          帮助
        </TooltipTrigger>
        <TooltipContent>查看操作说明</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
