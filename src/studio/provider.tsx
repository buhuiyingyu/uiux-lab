import { useState, type ReactNode } from 'react'
import { DesignSystemContext } from './context'
import {
  parseConfig,
  storageKey,
  type DesignConfig,
} from '@/design-system/foundations/config'
import {
  applyConfig,
  defaultWorkbench,
  parseWorkbench,
  presetConfig,
  presets,
  workbenchStorageKey,
} from '@/design-system/foundations/presets'

function loadSaved() {
  try {
    const raw = localStorage.getItem(workbenchStorageKey)
    if (raw)
      return {
        workbench: parseWorkbench(JSON.parse(raw)),
        message:
          '已恢复配色；通用参数以最后保存时选中的方案为准，所有方案共用。',
      }
    const old = localStorage.getItem(storageKey)
    const workbench = old
      ? applyConfig(defaultWorkbench(), 'muse', parseConfig(JSON.parse(old)))
      : defaultWorkbench()
    return {
      workbench,
      message: old
        ? '原有配色已载入平台默认，其他参数已设为所有方案共用。'
        : '',
    }
  } catch {
    return {
      workbench: defaultWorkbench(),
      message: '本地方案不可用，已载入默认方案；原存储未覆盖。',
    }
  }
}
export function DesignSystemProvider({ children }: { children: ReactNode }) {
  const [initial] = useState(loadSaved)
  const [workbench, setWorkbench] = useState(initial.workbench)
  const [saved, setSaved] = useState(JSON.stringify(initial.workbench.schemes))
  const [message, announce] = useState(initial.message)
  const preset = workbench.active
  const config = workbench.schemes[preset]
  function replaceConfig(next: DesignConfig) {
    setWorkbench((previous) => applyConfig(previous, preset, next))
  }
  function save() {
    try {
      localStorage.setItem(workbenchStorageKey, JSON.stringify(workbench))
      setSaved(JSON.stringify(workbench.schemes))
      announce('各方案配色与全局共用参数已保存，刷新后恢复当前方案。')
    } catch {
      announce('浏览器无法保存。修改仍保留在本次会话，请导出当前方案备份。')
    }
  }
  return (
    <DesignSystemContext
      value={{
        config,
        preset,
        baseline: presetConfig(preset),
        switchPreset: (id) => {
          setWorkbench((previous) => ({ ...previous, active: id }))
          announce(
            `已切换到${presets.find((item) => item.id === id)!.label}，全局共用参数保持不变。`,
          )
        },
        setValue: (id, value) =>
          setWorkbench((previous) =>
            applyConfig(previous, previous.active, {
              ...previous.schemes[previous.active],
              values: {
                ...previous.schemes[previous.active].values,
                [id]: value,
              },
            }),
          ),
        replaceConfig,
        reset: () => {
          replaceConfig(presetConfig(preset))
          announce('当前方案配色与全局共用参数已恢复默认，其他方案配色保留。')
        },
        save,
        message,
        announce,
        dirty: JSON.stringify(workbench.schemes) !== saved,
      }}
    >
      {children}
    </DesignSystemContext>
  )
}
