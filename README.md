# LuxLayer Interiors

## Production deployment

A push to `main` starts [Deploy LuxLayer](https://github.com/viraj-panchal-git/lux-art/actions/workflows/netlify.yml).
GitHub Actions checks out the commit, runs the Netlify CLI using `netlify.toml`,
and checks the homepage at https://luxlayerinteriors.com after publishing.
Compare the commit SHA with the [Netlify deploy history](https://app.netlify.com/projects/luxlayer-interiors/deploys).

Keep `DATABASE_URL` and `AUTH_SECRET` in Netlify's production environment.
Before the deployment token expires, replace `NETLIFY_AUTH_TOKEN` in the
repository's GitHub Actions secrets. To retry, run Deploy LuxLayer on `main`.
