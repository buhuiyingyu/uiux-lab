import { useId, type ComponentProps } from 'react'
import { IconSearch } from '@tabler/icons-react'
import { Input } from '@/design-system/components/input/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/design-system/components/select/select'
import { Slider } from '@/design-system/components/slider/slider'
import { Textarea } from '@/design-system/components/textarea/textarea'

const fieldStates = [
  ['default', '默认'],
  ['hover', '悬停'],
  ['focus', '聚焦'],
  ['filled', '已填写'],
  ['error', '错误'],
  ['disabled', '禁用'],
  ['readonly', '只读'],
] as const
const selectStates = [
  ['default', '默认'],
  ['hover', '悬停'],
  ['focus', '聚焦'],
  ['selected', '已选择'],
  ['error', '错误'],
  ['disabled', '禁用'],
] as const
const choiceStates = [
  ['default', '未选中'],
  ['hover', '悬停'],
  ['focus', '聚焦'],
  ['selected', '已选中'],
  ['disabled', '禁用未选'],
  ['disabled-selected', '禁用已选'],
] as const
const options = [
  { value: 'design', label: '设计' },
  { value: 'development', label: '研发' },
  { value: 'product', label: '产品' },
]

function InputWithIcon(props: ComponentProps<typeof Input>) {
  return (
    <div className="form-state-input-icon">
      <Input {...props} />
      <IconSearch aria-hidden="true" />
    </div>
  )
}

export function ButtonInputPreview() {
  const id = useId()
  return (
    <div className="form-states">
      <section className="preview-section" aria-label="表单组件尺寸">
        <h2 className="preview-label mb-4">组件尺寸</h2>
        <div className="flex flex-col gap-5">
          {(['input', 'icon-input', 'soft-input', 'select'] as const).map(
            (kind) => {
              const title = {
                input: '输入框',
                'icon-input': '前置图标输入框',
                'soft-input': '浅色填充输入框',
                select: '下拉框',
              }[kind]
              const Control = kind === 'input' ? Input : InputWithIcon
              return (
                <div key={kind} role="group" aria-label={`${title}尺寸`}>
                  <h3 className="preview-label preview-muted mb-3">{title}</h3>
                  <div className="form-state-fields items-end">
                    {(
                      [
                        ['lg', '大'],
                        ['default', '中'],
                        ['sm', '小'],
                      ] as const
                    ).map(([size, label]) => (
                      <div className="preview-stack" key={size}>
                        <label
                          className="preview-label"
                          htmlFor={`${id}-${kind}-${size}`}
                        >
                          {label}
                        </label>
                        {kind === 'select' ? (
                          <Select items={options}>
                            <SelectTrigger
                              id={`${id}-${kind}-${size}`}
                              size={size}
                              aria-label={`${title} · ${label}尺寸`}
                            >
                              <SelectValue placeholder="请选择" />
                            </SelectTrigger>
                            <SelectContent alignItemWithTrigger={false}>
                              {options.map((option) => (
                                <SelectItem
                                  key={option.value}
                                  value={option.value}
                                >
                                  {option.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        ) : (
                          <Control
                            id={`${id}-${kind}-${size}`}
                            size={size}
                            aria-label={`${title} · ${label}尺寸`}
                            className={
                              kind === 'soft-input'
                                ? 'form-state-input-soft'
                                : undefined
                            }
                            placeholder={
                              kind === 'input' ? '请输入内容' : '搜索名称'
                            }
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )
            },
          )}
        </div>
      </section>
      <section className="preview-section">
        <h2 className="preview-label mb-2">表单组件状态</h2>
        <p className="preview-label preview-muted">
          以下固定展示各状态；也可输入、选择、悬停或使用 Tab 体验实际交互。
        </p>
      </section>
      {(['input', 'icon-input', 'soft-input', 'textarea'] as const).map(
        (kind) => {
          const title = {
            input: '输入框',
            'icon-input': '前置图标输入框',
            'soft-input': '浅色填充输入框',
            textarea: '多行输入框',
          }[kind]
          const Control = {
            input: Input,
            'icon-input': InputWithIcon,
            'soft-input': InputWithIcon,
            textarea: Textarea,
          }[kind]
          return (
            <section
              className="preview-section"
              key={kind}
              aria-label={`${title}状态`}
            >
              <h3 className="preview-label preview-muted mb-3">{title}</h3>
              <div className="form-state-fields">
                {fieldStates.map(([state, label]) => (
                  <div className="preview-stack" key={state}>
                    <label
                      className="preview-label"
                      htmlFor={`${id}-${kind}-${state}`}
                    >
                      {label}
                    </label>
                    <Control
                      className={
                        kind === 'soft-input'
                          ? 'form-state-input-soft'
                          : undefined
                      }
                      id={`${id}-${kind}-${state}`}
                      aria-label={`${title} · ${label}`}
                      autoComplete="off"
                      data-preview-state={state}
                      placeholder={
                        kind === 'soft-input'
                          ? '搜索名称'
                          : kind === 'icon-input'
                            ? '搜索项目名称'
                            : '请输入内容'
                      }
                      defaultValue={
                        state === 'filled' || state === 'readonly'
                          ? '示例内容'
                          : undefined
                      }
                      disabled={state === 'disabled'}
                      readOnly={state === 'readonly'}
                      aria-invalid={state === 'error' || undefined}
                      aria-describedby={
                        state === 'error' ? `${id}-${kind}-error` : undefined
                      }
                    />
                    {state === 'error' && (
                      <p
                        id={`${id}-${kind}-error`}
                        className="preview-error text-xs"
                      >
                        请输入有效内容
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )
        },
      )}
      {[false, true].map((multiple) => {
        const title = multiple ? '下拉多选' : '下拉单选'
        const kind = multiple ? 'multiple' : 'single'
        return (
          <section
            className="preview-section"
            key={kind}
            aria-label={`${title}状态`}
          >
            <h3 className="preview-label preview-muted mb-3">{title}</h3>
            <div className="form-state-fields">
              {selectStates.map(([state, label]) => (
                <div className="preview-stack" key={state}>
                  <label
                    className="preview-label"
                    htmlFor={`${id}-${kind}-${state}`}
                  >
                    {label}
                  </label>
                  <Select
                    multiple={multiple}
                    items={options}
                    defaultValue={
                      multiple
                        ? state === 'selected'
                          ? ['design', 'development']
                          : []
                        : state === 'selected'
                          ? 'design'
                          : null
                    }
                    disabled={state === 'disabled'}
                  >
                    <SelectTrigger
                      id={`${id}-${kind}-${state}`}
                      aria-label={`${title} · ${label}`}
                      data-preview-state={state}
                      aria-invalid={state === 'error' || undefined}
                      aria-describedby={
                        state === 'error' ? `${id}-${kind}-error` : undefined
                      }
                    >
                      <SelectValue
                        placeholder={multiple ? '请选择（可多选）' : '请选择'}
                      />
                    </SelectTrigger>
                    <SelectContent alignItemWithTrigger={false}>
                      {options.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {state === 'error' && (
                    <p
                      id={`${id}-${kind}-error`}
                      className="preview-error text-xs"
                    >
                      请至少选择一项
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )
      })}
      {(['radio', 'checkbox', 'switch'] as const).map((kind) => {
        const title = { radio: '单选框', checkbox: '复选框', switch: '开关' }[
          kind
        ]
        return (
          <section
            className="preview-section"
            key={kind}
            aria-label={`${title}状态`}
          >
            <h3 className="preview-label preview-muted mb-3">{title}</h3>
            <div className="form-state-choices">
              {choiceStates.map(([state, label]) => (
                <label
                  className="form-state-choice"
                  key={state}
                  data-preview-state={state}
                >
                  <input
                    className={
                      kind === 'switch'
                        ? 'form-state-switch'
                        : 'form-state-check'
                    }
                    type={kind === 'radio' ? 'radio' : 'checkbox'}
                    role={kind === 'switch' ? 'switch' : undefined}
                    aria-label={`${title} · ${label}`}
                    defaultChecked={
                      state === 'selected' || state === 'disabled-selected'
                    }
                    disabled={state.startsWith('disabled')}
                  />
                  {label}
                </label>
              ))}
              {kind === 'checkbox' && (
                <label className="form-state-choice">
                  <input
                    className="form-state-check"
                    type="checkbox"
                    aria-label="复选框 · 半选"
                    ref={(node) => {
                      if (node) node.indeterminate = true
                    }}
                  />
                  半选
                </label>
              )}
            </div>
          </section>
        )
      })}
      <section className="preview-section" aria-label="滑块状态">
        <h3 className="preview-label preview-muted mb-3">滑块</h3>
        <div className="form-state-fields">
          {(
            [
              ['default', '默认'],
              ['hover', '悬停'],
              ['focus', '聚焦'],
              ['disabled', '禁用'],
            ] as const
          ).map(([state, label]) => (
            <div
              key={state}
              className="preview-stack"
              data-preview-state={state}
            >
              <span className="preview-label">{label}</span>
              <Slider
                className="my-3"
                aria-label={`滑块 · ${label}`}
                defaultValue={[40]}
                disabled={state === 'disabled'}
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
