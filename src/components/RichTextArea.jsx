import { TextArea } from 'semantic-ui-react'

export default function RichTextArea({ value, onChange, placeholder, maxLength = 3000, minRows = 4 }) {
  function handleChange(_, d) {
    const next = (d.value ?? '').slice(0, maxLength)
    onChange(next)
  }
  return (
    <div>
      <TextArea
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
        rows={minRows}
        style={{ resize: 'vertical' }}
      />
      <div className="rich-counter">{(value?.length ?? 0)}/{maxLength}</div>
    </div>
  )
}
