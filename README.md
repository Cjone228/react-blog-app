# Margin Notes

A small responsive blog built with React and Vite. Posts, authors, and comments load from JSONPlaceholder. New comments are submitted to its demo API and added to the page; JSONPlaceholder does not persist submitted comments between reloads.

## Run the app

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. To create a production build, run `npm run build`. To check the code, run `npm run lint`.

## Login demo

The login flow is a frontend-only demonstration: enter any username and a password
of at least 8 characters. The signed-in username is stored in browser local storage
so it persists across reloads. There is no backend credential check, so this demo
must not be used to protect real accounts or sensitive data.

The landing page is `/`, the protected blog index is `/blog`, and individual posts
remain publicly readable. Only signed-in visitors can submit comments.

## Project structure

- `src/components/` contains the header, blog post, comment section, and footer.
- `src/api.js` contains the shared JSONPlaceholder request helper.
- `src/components/BlogPostsPage.jsx` loads the post list.
- `src/components/IndividualPostPage.jsx` loads an individual post, its author, and its comments.
- `src/App.jsx` assembles the page sections.
- `src/App.css` and `src/index.css` contain the page styles and design tokens.
