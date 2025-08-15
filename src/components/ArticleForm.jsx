import { Form, Input } from 'semantic-ui-react'
import TagInput from './TagInput.jsx'
import RichTextArea from './RichTextArea.jsx'

export default function ArticleForm({ value, onChange }) {
  return (
    <Form>
      <Form.Field required>
        <label>Title</label>
        <Input
          placeholder="e.g., A Practical Guide to React Hooks"
          value={value.title}
          onChange={(_, d) => onChange({ title: d.value })}
          maxLength={120}
        />
        <div className="field-note">{value.title.length}/120</div>
      </Form.Field>

      <Form.Field>
        <label>Cover Image URL (optional)</label>
        <Input
          placeholder="https://…"
          value={value.coverUrl}
          onChange={(_, d) => onChange({ coverUrl: d.value })}
          type="url"
        />
      </Form.Field>

      <Form.Field required>
        <label>Summary</label>
        <RichTextArea
          placeholder="A short summary of your article (1–3 sentences)…"
          value={value.summary}
          onChange={(v) => onChange({ summary: v })}
          maxLength={300}
          minRows={3}
        />
      </Form.Field>

      <Form.Field required>
        <label>Article Content</label>
        <RichTextArea
          placeholder="Write your article content here…"
          value={value.body}
          onChange={(v) => onChange({ body: v })}
          maxLength={8000}
          minRows={10}
        />
      </Form.Field>

      <Form.Field required>
        <label>Tags</label>
        <TagInput
          value={value.tags}
          onChange={(tags) => onChange({ tags })}
          placeholder="Press Enter to add a tag (e.g., react, performance, patterns)"
          maxTags={8}
        />
      </Form.Field>
    </Form>
  )
}
