# Ever Build Construction

Website for Ever Build Construction, made with React and Vite.

## Work on it

```
npm install
npm run dev
```

## Put it online

Every push to `main` builds the site and uploads it to https://tdcatalog.com/design/ever-build-construction/ (see `.github/workflows/deploy.yml`). It needs three repository secrets: `FTP_SERVER`, `FTP_USERNAME` and `FTP_PASSWORD`.

To upload by hand instead, run `npm run build` and upload everything **inside** `dist`. The source files in the main folder do not run on normal hosting.

## Before launch

Phone, email, social links, reviews and projects in `src/content.js` are samples. The quote form opens an email draft; it does not send by itself.
