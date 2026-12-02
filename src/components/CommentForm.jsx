import { useState } from 'react'

function CommentForm({ onAddComment, username }) {
  const [body, setBody] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    const trimmedBody = body.trim()
    if (!trimmedBody) {
      setError('Enter a comment before posting.')
      return
    }

    setSubmitting(true)
    setError('')
    try {
      await onAddComment({ name: username, body: trimmedBody })
      setBody('')
    } catch (requestError) {
      setError(requestError.message || 'Your comment could not be posted. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form className="comment-form" onSubmit={handleSubmit}>
      <p className="comment-form__identity">Commenting as <strong>{username}</strong></p>
      <label htmlFor="comment-text">Comment</label>
      <textarea
        id="comment-text"
        name="comment"
        maxLength={500}
        value={body}
        onChange={(event) => setBody(event.target.value)}
        required
      />
      <button type="submit" disabled={submitting}>{submitting ? 'Posting…' : 'Post comment'}</button>
      {error && <p className="error-message" role="alert">{error}</p>}
    </form>
  )
}

export default CommentForm