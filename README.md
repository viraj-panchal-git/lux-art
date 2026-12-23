# lux-art
lux-art

## Production deployment

Netlify project `luxlayer-interiors` builds pushes to `main` with the settings in
`netlify.toml`. Check the [deploy history](https://app.netlify.com/projects/luxlayer-interiors/deploys)
for the commit and build status. A failed build leaves the previous production
deploy live at https://luxlayerinteriors.com.

Keep `DATABASE_URL` and `AUTH_SECRET` in Netlify's production environment.
