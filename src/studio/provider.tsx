import { useEffect, useState, type ReactNode } from 'react'
import { Toast } from '@base-ui/react/toast'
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
  workbenchStorageKey,
} from '@/design-system/foundations/presets'

function loadSaved() {
  try {
    const raw = localStorage.getItem(workbenchStorageKey)
    if (raw)
      return {
        workbench: parseWorkbench(JSON.parse(raw)),
        message: '',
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
  const { add, close } = Toast.useToastManager()
  useEffect(() => {
    if (initial.message) add({ id: 'studio-notice', title: initial.message })
  }, [add, initial.message])
  function announce(message: string) {
    if (message) add({ id: 'studio-notice', title: message })
    else close('studio-notice')
  }
  const preset = workbench.active
  const config = workbench.schemes[preset]
  function replaceConfig(next: DesignConfig) {
    setWorkbench((previous) => applyConfig(previous, preset, next))
  }
  function save() {
    try {
      localStorage.setItem(workbenchStorageKey, JSON.stringify(workbench))
      setSaved(JSON.stringify(workbench.schemes))
      announce('')
    } catch {
      announce('浏览器无法保存。修改仍保留在本次会话，请导出当前方案备份。')
    }
  }
  function restoreDefaults() {
    try {
      localStorage.removeItem(storageKey)
      localStorage.removeItem(workbenchStorageKey)
    } catch {
      announce('无法清除本地配置，当前方案未改变。请检查浏览器存储权限后重试。')
      return
    }
    const defaults = defaultWorkbench()
    setWorkbench(defaults)
    setSaved(JSON.stringify(defaults.schemes))
    announce('已清除本地配置，所有方案与共用参数已还原为默认数据。')
  }
  return (
    <DesignSystemContext
      value={{
        config,
        schemes: workbench.schemes,
        preset,
        baseline: presetConfig(preset),
        switchPreset: (id) => {
          setWorkbench((previous) => ({ ...previous, active: id }))
          announce('')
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
        restoreDefaults,
        announce,
        dirty: JSON.stringify(workbench.schemes) !== saved,
      }}
    >
      {children}
    </DesignSystemContext>
  )
}
