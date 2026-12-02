import { Link } from 'react-router'
import { useAuth } from '../useAuth.js'

function HomePage() {
  const { user } = useAuth()

  return (
    <section className="home-page" aria-labelledby="home-title">
      <div className="home-page__copy">
        <p className="eyebrow">A little space for the things worth keeping</p>
        <h1 id="home-title">Stories, thoughts, and <em>everything in between.</em></h1>
        <p className="home-page__intro">
          Margin Notes is a place to slow down, share what you&apos;re learning,
          and find a fresh perspective in someone else&apos;s everyday.
        </p>
        <div className="home-page__actions">
          <Link className="button-link" to="/blog">Explore the blog <span aria-hidden="true">→</span></Link>
          {!user && <Link className="home-page__login-link" to="/login">Log in to join the conversation</Link>}
        </div>
      </div>
      <div className="home-page__note" aria-label="A note about Margin Notes">
        <span className="home-page__note-mark" aria-hidden="true">“</span>
        <p>Good things happen when we make room for a thought.</p>
        <span className="home-page__note-caption">A note to begin with</span>
      </div>
      <div className="home-page__footer">
        <span>Read at your own pace.</span>
        <span>Stay for a thought.</span>
        <span>Leave a note of your own.</span>
      </div>
    </section>
  )
}

export default HomePage
