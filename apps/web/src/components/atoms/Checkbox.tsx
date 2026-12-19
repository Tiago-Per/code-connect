import type { InputHTMLAttributes } from 'react'
import Icon from './Icon.tsx'

type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>

export default function Checkbox({ className = '', ...rest }: CheckboxProps) {
  return (
    <span className={`relative inline-flex size-6 shrink-0 ${className}`}>
      <input
        type="checkbox"
        className="peer size-full cursor-pointer appearance-none rounded-sm border-2 border-muted bg-transparent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        {...rest}
      />
      <Icon
        name="check"
        className="pointer-events-none absolute inset-0.5 hidden size-5 text-brand peer-checked:block"
      />
    </span>
  )
}
