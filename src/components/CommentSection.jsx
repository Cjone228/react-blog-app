import CommentForm from './CommentForm.jsx'
import { Link } from 'react-router'

function CommentSection({ comments, onAddComment, user, returnTo }) {
  return (
    <div className="comment-section">
      {user
        ? <CommentForm onAddComment={onAddComment} username={user.username} />
        : <p className="comment-login-prompt">Want to leave a note? <Link to="/login" state={{ from: returnTo }}>Log in</Link> to join the conversation.</p>}
      {comments.length === 0 ? (
        <p className="empty-comments">No comments yet. Be the first to comment!</p>
      ) : (
        <ol className="comment-list" aria-label={`${comments.length} comments`}>
          {comments.map((comment) => (
            <li className="comment" key={comment.id}>
              <p className="comment__heading">
                <span className="comment__author">{comment.name}</span>
              </p>
              <p className="comment__text">{comment.body}</p>
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}

export default CommentSection