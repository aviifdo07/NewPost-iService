import { useMemo, useState } from 'react'
import { Container, Header, Segment, Divider, Button, Icon, Message } from 'semantic-ui-react'
import PostTypeSelector from './components/PostTypeSelector.jsx'
import QuestionForm from './components/QuestionForm.jsx'
import ArticleForm from './components/ArticleForm.jsx'
import PreviewPane from './components/PreviewPane.jsx'
import { validateArticle, validateQuestion } from './utils/validators.js'

export default function App() {
  const [type, setType] = useState('question') // 'question' | 'article'
  const [form, setForm] = useState({
    title: '',
    body: '',
    tags: [],
    category: '',
    summary: '',
    coverUrl: ''
  })
  const [submitted, setSubmitted] = useState(null) // holds payload preview

  const isValid = useMemo(() => {
    return type === 'question' ? validateQuestion(form) : validateArticle(form)
  }, [type, form])

  function handleChange(patch) {
    setForm(prev => ({ ...prev, ...patch }))
  }

  function handleSubmit() {
    // In this task, we do NOT persist to a DB; just preview/log for the demo. (Per brief)
    const payload = {
      type,
      title: form.title.trim(),
      body: form.body.trim(),
      tags: form.tags,
      ...(type === 'question'
        ? { category: form.category }
        : { summary: form.summary.trim(), coverUrl: form.coverUrl.trim() })
    }
    console.info('Post payload (demo only):', payload)
    setSubmitted(payload)
  }

  return (
    <Container style={{ paddingTop: 24, paddingBottom: 48 }}>
      <Header as="h1" content="Create a New Post" subheader="Ask a question or publish an article" />
      <Segment>
        <PostTypeSelector value={type} onChange={setType} />
        <Divider />
        {type === 'question' ? (
          <QuestionForm value={form} onChange={handleChange} />
        ) : (
          <ArticleForm value={form} onChange={handleChange} />
        )}

        <Divider hidden />
        <Button
          primary
          size="large"
          onClick={handleSubmit}
          disabled={!isValid}
          icon
          labelPosition="left"
          aria-disabled={!isValid}
          title={!isValid ? 'Complete required fields' : 'Ready to post'}
        >
          <Icon name="send" />
          Post (Demo)
        </Button>

        {!isValid && (
          <Message warning icon="info circle" header="Complete the required fields" content="Title and content are required. Add at least one tag. For questions, select a category; for articles, add a summary." />
        )}
      </Segment>

      <PreviewPane data={submitted} />
    </Container>
  )
}
