import { useState } from 'react'
import { IconRobot } from '@tabler/icons-react'
import { AgentInput } from './agent-input'
import { Feedback } from '../../examples/feedback'

export function AgentInputPreview() {
  const [value, setValue] = useState('')
  const [submitted, setSubmitted] = useState('')
  return (
    <>
      <div className="mb-6 flex items-center gap-3">
        <div className="preview-launch-icon">
          <IconRobot aria-hidden="true" />
        </div>
        <div>
          <h3 className="preview-heading">有什么想法？</h3>
          <p className="preview-copy preview-muted">从一个问题开始。</p>
        </div>
      </div>
      <AgentInput
        value={value}
        onValueChange={setValue}
        onSubmit={(text) => {
          setSubmitted(text)
          setValue('')
        }}
        prompts={['整理一份项目计划', '帮我优化这段文案', '总结设计规范']}
      />
      <Feedback>
        {submitted
          ? '已提交：' + submitted
          : '本地交互预览，尚未连接模型。Enter 换行，点击发送提交。'}
      </Feedback>
      {submitted && (
        <p className="preview-label preview-muted mt-2">
          仅展示提交内容，尚未连接模型。
        </p>
      )}
    </>
  )
}
