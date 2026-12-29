# eliteplandesigns

GitHub Pages site for Elite Plan Designs.

## Structure

```
index.html        Home page
404.html          Custom "page not found" page
assets/css/       Stylesheets
assets/js/        Scripts
assets/img/       Images and favicon
.nojekyll         Serve files as-is (skip Jekyll processing)
```

## Local preview

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Publishing

1. Push to `main`.
2. On GitHub: **Settings → Pages → Build and deployment**, set Source to
   **Deploy from a branch**, branch `main`, folder `/ (root)`.
3. The site will be live at https://alexrider96.github.io/eliteplandesigns/.

### Custom domain (optional)

Add a `CNAME` file containing your domain (e.g. `www.eliteplandesigns.com`),
point your DNS at GitHub Pages, then set the domain under Settings → Pages.
If you use a custom domain, change the `/eliteplandesigns/` paths in
`404.html` to `/`.
