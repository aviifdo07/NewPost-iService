import { Segment, Radio, Icon } from 'semantic-ui-react'

export default function PostTypeSelector({ value, onChange }) {
  return (
    <Segment secondary>
      <strong style={{ marginRight: 12 }}>Post type:</strong>
      <Radio
        label={<><Icon name="help circle" /> Question</>}
        name="postType"
        value="question"
        checked={value === 'question'}
        onChange={() => onChange('question')}
        style={{ marginRight: 20 }}
      />
      <Radio
        label={<><Icon name="file alternate outline" /> Article</>}
        name="postType"
        value="article"
        checked={value === 'article'}
        onChange={() => onChange('article')}
      />
    </Segment>
  )
}
