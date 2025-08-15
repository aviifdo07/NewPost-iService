import { useState } from 'react'
import { Input, Icon } from 'semantic-ui-react'

export default function TagInput({ value = [], onChange, placeholder, maxTags = 6 }) {
  const [draft, setDraft] = useState('')

  function add(tag) {
    const t = tag.trim().toLowerCase()
    if (!t || value.includes(t) || value.length >= maxTags) return
    onChange([...value, t])
    setDraft('')
  }

  function remove(tag) {
    onChange(value.filter(v => v !== tag))
  }

  function onKeyDown(e) {
    if (e.key === 'Enter') {
      e.preventDefault()
      add(draft)
    }
  }

  return (
    <div>
      <Input
        fluid
        placeholder={placeholder}
        value={draft}
        onChange={(_, d) => setDraft(d.value)}
        onKeyDown={onKeyDown}
      />
      <div style={{ marginTop: 8 }}>
        {value.map(tag => (
          <span className="tag-pill" key={tag}>
            #{tag}
            <Icon className="remove" name="close" onClick={() => remove(tag)} aria-label={`Remove ${tag}`} />
          </span>
        ))}
      </div>
      <div className="field-note">
        {value.length}/{maxTags} tags
      </div>
    </div>
  )
}
