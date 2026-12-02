import { Slider } from './slider'
export function SliderExample() {
  return (
    <Slider
      aria-label="圆角大小"
      defaultValue={[10]}
      min={0}
      max={24}
      step={1}
    />
  )
}
