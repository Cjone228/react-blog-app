import './App.css'
import { Route, Routes } from 'react-router'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import BlogPostsPage from './components/BlogPostsPage.jsx'
import ContactPage from './components/ContactPage.jsx'
import IndividualPostPage from './components/IndividualPostPage.jsx'
import HomePage from './components/HomePage.jsx'
import LoginPage from './components/LoginPage.jsx'
import RequireAuth from './components/RequireAuth.jsx'
import { AuthProvider } from './AuthProvider.jsx'
import { ThemeProvider } from './ThemeContext.jsx'

function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <div className="app">
          <Header />
          <main className="page-content">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route element={<RequireAuth />}>
                <Route path="/blog" element={<BlogPostsPage />} />
              </Route>
              <Route path="/posts/:postId" element={<IndividualPostPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<p className="not-found">That page could not be found.</p>} />
            </Routes>
          </main>
          <Footer />
        </div>
      </ThemeProvider>
    </AuthProvider>
  )
}

export default App
