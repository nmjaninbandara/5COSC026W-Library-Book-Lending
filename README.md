# Libora — Library Book Lending

**Janin Bandara · w2182280 · 5COSC026W**

[Open Libora](https://nmjaninbandara.github.io/5COSC026W-Library-Book-Lending/) · [Source code](https://github.com/nmjaninbandara/5COSC026W-Library-Book-Lending)

Libora is a React and TypeScript single-page application. Readers can find books, borrow available titles for 14 days and track their return dates. The demo account can also manage the catalogue.

## Try the demo

Sign in with `janin@libora.com` and `Libora123`. These public credentials are for the simulation only.

1. Open **Book Catalogue** and search for **The Tokyo Zodiac Murders**.
2. Open the book, select **Borrow Book** and confirm.
3. Visit **Home**. With the original data, availability falls from seven books to six. The library has four loans, but only one belongs to the demo user.
4. Open **My Borrowings** and select **Return** to restore availability.

**Refreshing the page resets book edits and loans.** The simulated login token stays in local storage until logout or removal. This frontend demo has no backend authentication or permanent database.

## Run locally

Use Node.js 24, npm and Git. If you have already extracted the coursework ZIP, open the folder containing `package.json` and start with `npm ci`.

```sh
git clone https://github.com/nmjaninbandara/5COSC026W-Library-Book-Lending.git
cd 5COSC026W-Library-Book-Lending
npm ci
npm run dev
```

Open the full **Local** URL printed by Vite, including the project path. Press Ctrl+C in that terminal to stop the server.

## Features

| Page | What you can do |
| --- | --- |
| Home | Check live availability, review current loans and open featured titles from The Bookshelf. |
| Book Catalogue | Search by title or author, filter by category and availability, and sort by title, rating or year. |
| Book Details | Read the description, check the ISBN and rating, and borrow an available book. |
| My Borrowings | Check borrowing dates, due dates and overdue indicators. Confirm or cancel a return. |
| Manage Books | Search by ISBN, title or author. Add, view, edit and delete records. Deletion is blocked for books on loan. |
| Add and Edit | Use a shared form with validation for required fields, duplicate ISBNs, year, rating and image paths. |
| Login | Show or hide the password, receive validation feedback and access protected routes. |

React Router uses hash-based navigation. The Context API shares library and authentication state. CSS media queries adapt the layout for mobile and laptop screens. The interface uses Inter and Lucide React icons.

## Screenshots

![Home with availability summary and current loans](docs/screenshots/home.png)

![Book Catalogue with search and filters](docs/screenshots/catalogue.png)

![My Borrowings on a mobile screen](docs/screenshots/borrowings-mobile.png)

![Manage Books with catalogue actions](docs/screenshots/manage.png)

## Book data

`public/data/books.json` contains an array of ten initial book objects. The app fetches the file using Vite's base URL. A sample record follows.

```json
{
  "id": 1,
  "title": "The Tokyo Zodiac Murders",
  "author": "Soji Shimada",
  "category": "Mystery",
  "isbn": "9781805335153",
  "publishedYear": 1981,
  "rating": 3.86,
  "description": "A detective investigates a series of mysterious murders connected to astrology.",
  "coverImage": "images/the-tokyo-zodiac-murders.jpg",
  "available": true
}
```

- `id` is a unique number used in routes and borrowing records. The ISBN is a 13-digit string.
- `title`, `author`, `category` and `description` are text. The year is an integer.
- `rating` is a number from 0 to 5 or `null` for an unrated book.
- `coverImage` is relative to `public/`. The example uses `public/images/the-tokyo-zodiac-murders.jpg`.
- `available` is the initial Boolean status. Current loans also affect the displayed status. Borrowing records contain `bookId`, `borrowDate` and `dueDate`.

## Tests and deployment

```sh
npm test
```

Press **q** to exit watch mode. To run once, build and preview locally, use the following commands.

```sh
npm run test:run
npm run build
npm run preview
```

The ten Vitest tests cover book cards, catalogue search and filtering, borrowing, returns, invalid login and protected route redirection. React Testing Library runs with jsdom. Open the preview URL printed in the terminal to check the production build.

Pushing to `main` triggers the GitHub Actions workflow in `.github/workflows/deploy.yml`. It runs tests, builds the site and publishes `dist/` to GitHub Pages under `/5COSC026W-Library-Book-Lending/`.

## Reflection

One of the most useful checks I made in Libora was to borrow a book and then look at the same title on three different pages. The catalogue needed to show that it was unavailable, Home needed to update the totals, and My Borrowings needed to show the return date. At first, each page loaded its own copy of the JSON data. Moving this work into LibraryProvider gave the pages a shared view of the collection.

I also had to distinguish between books already on loan in the sample data and books borrowed by the current user. This explains why a new session can show three loans on Home while My Borrowings is empty. Keeping borrowing records separate made it easier to understand which books the user could return.

Testing helped me investigate problems beyond the application itself. All ten tests passed locally before my first deployment attempt, but GitHub Actions reported that document and localStorage were missing. Forcing jsdom brought two tests back. The remaining failures showed missing matchers and duplicate elements. I checked the saved Vitest configuration and setup file, then ran all ten tests again successfully.

Even after the deployment workflow passed, the public page was blank. The browser console showed that the JavaScript and CSS requests were missing the repository name. Correcting the base path fixed the live page. I learned to check the published website as well as the build result.

For accessibility, I adjusted text contrast and heading order. The Manage Books Lighthouse score improved from 94 to 100. I also tested navigation using the keyboard. In a future version, I would add persistent storage so that readers could refresh the page without losing their borrowing records.

## AI use declaration

I used OpenAI ChatGPT for interface design, React and TypeScript code, CSS layouts, form validation, testing, debugging, GitHub Pages deployment and drafting this README and reflection. ChatGPT influenced most of the application and test code, including initial drafts of complete components. I ran the tests, checked the interface and investigated local and deployment errors with its assistance.
