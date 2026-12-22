# Album

Album is a read-only browser for the [JSONPlaceholder demo API](https://jsonplaceholder.typicode.com/). Filter albums by user ID, export the filtered list as CSV, and open an album to browse its photos.

## Run locally

Use Node.js 24 with npm. The compatible Node.js versions are listed in `package.json`.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The app fetches albums and photos from the public API and needs an internet connection.

## Checks

```sh
npm run lint
npm run build
```
