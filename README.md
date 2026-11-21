# motnix — website v0

A standalone static landing page. No dependencies or build step. The fashion illustration is an original local SVG.

Google Analytics 4 (`G-H2268HL7RN`) loads only after explicit consent. Visitors can reject or withdraw through Cookie settings. The preference is stored locally for up to six months. See `privacy.html` for the public notice. Review Google Analytics property settings (retention, enhanced measurement, and advertising features) separately; website code does not control all account settings.

## Local preview

From this directory:

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

Visit http://localhost:4173. You can also open `index.html` directly.

## Edit

- `index.html`: copy and page metadata.
- `style.css`: layout, type, and colours.
- `assets/editorial.svg`: illustration.

## Publishing options

GitHub Pages is suitable. GitHub Free requires a public source repository; eligible paid plans allow a private source repository. Either way, the published site is public. Publish **only this directory**, never the surrounding Motnix workspace.

For GitHub Pages: create a dedicated repository, upload these files, then select Settings → Pages → Deploy from a branch → main → /(root). Add `motnix.com` as a custom domain in Pages settings before configuring DNS. Follow GitHub's current custom-domain instructions for the apex records and the `www` CNAME, then enable Enforce HTTPS once the certificate is ready. Domain verification is recommended.

If keeping source private without a paid GitHub plan matters, a static host such as Cloudflare Pages is another option.

Do not change GoDaddy nameservers or remove existing DNS records blindly. Preserve mail-related MX and TXT records. No domain changes or publication have been performed.
