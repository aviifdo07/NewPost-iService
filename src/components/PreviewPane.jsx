import { Segment, Header, Label, Image } from 'semantic-ui-react'

export default function PreviewPane({ data }) {
  return (
    <Segment style={{ marginTop: 24 }}>
      <Header as="h3" content="Submission Preview" subheader="Shown after you click Post (Demo)" />
      {!data ? (
        <div className="preview-empty">Nothing to preview yet. Fill the form and click “Post (Demo)”.</div>
      ) : (
        <div>
          <Label color="blue" content={data.type.toUpperCase()} />
          <Header as="h2" style={{ marginTop: 10 }}>{data.title}</Header>
          {data.coverUrl && <Image src={data.coverUrl} alt="Cover" rounded style={{ maxHeight: 200, objectFit: 'cover' }} />}
          {data.summary && <p><em>{data.summary}</em></p>}
          {data.category && <p><strong>Category:</strong> {data.category}</p>}
          <div style={{ whiteSpace: 'pre-wrap', marginTop: 8 }}>{data.body}</div>
          <div style={{ marginTop: 12 }}>
            {data.tags?.map(t => <Label key={t} content={`#${t}`} />)}
          </div>
        </div>
      )}
    </Segment>
  )
}
