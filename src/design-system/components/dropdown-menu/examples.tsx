import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from './dropdown-menu'
import { Button } from '../button/button'
export function DropdownMenuExample() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        更多操作
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem disabled>暂无可用操作</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
