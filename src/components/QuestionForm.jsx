import { Form, Dropdown, Input } from 'semantic-ui-react'
import TagInput from './TagInput.jsx'
import RichTextArea from './RichTextArea.jsx'

const CATEGORY_OPTIONS = [
  { key: 'frontend', text: 'Frontend', value: 'frontend' },
  { key: 'backend', text: 'Backend', value: 'backend' },
  { key: 'devops', text: 'DevOps', value: 'devops' },
  { key: 'security', text: 'Security', value: 'security' }
]

export default function QuestionForm({ value, onChange }) {
  return (
    <Form>
      <Form.Field required>
        <label>Title</label>
        <Input
          placeholder="e.g., How do I debounce a search input in React?"
          value={value.title}
          onChange={(_, d) => onChange({ title: d.value })}
          maxLength={120}
        />
        <div className="field-note">{value.title.length}/120</div>
      </Form.Field>

      <Form.Field required>
        <label>Category</label>
        <Dropdown
          placeholder="Select a category"
          selection
          options={CATEGORY_OPTIONS}
          value={value.category}
          onChange={(_, d) => onChange({ category: d.value })}
        />
      </Form.Field>

      <Form.Field required>
        <label>Question Details</label>
        <RichTextArea
          placeholder="Describe the problem, what you tried, and expected vs actual results…"
          value={value.body}
          onChange={(v) => onChange({ body: v })}
          maxLength={3000}
          minRows={6}
        />
      </Form.Field>

      <Form.Field required>
        <label>Tags</label>
        <TagInput
          value={value.tags}
          onChange={(tags) => onChange({ tags })}
          placeholder="Press Enter to add a tag (e.g., react, hooks, css)"
          maxTags={6}
        />
      </Form.Field>
    </Form>
  )
}
