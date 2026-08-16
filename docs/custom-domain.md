# Pointing a custom domain at this site

Everything below is done once. Buying the domain is the only step that costs
money or that cannot be scripted.

## 1. Tell the repository the domain

Create `public/CNAME` containing the bare hostname and nothing else — no
protocol, no trailing slash, no newline fuss:

```
ben.dev
```

Because it lives in `public/`, the build copies it to the site root, which is
where GitHub Pages looks for it. Adding it in the GitHub UI instead works too,
but the UI writes it to the repository root, where the next deploy will drop it.
Keep it in `public/`.

## 2. Update the two places the origin is hard-coded

```
astro.config.mjs   →  site: 'https://ben.dev'
src/data/site.ts   →  url:  'https://ben.dev'
public/robots.txt  →  Sitemap: https://ben.dev/sitemap-index.xml
```

These drive the canonical tags, the Open Graph URLs, and the sitemap. Miss one
and search engines see two origins for the same content.

## 3. DNS

For an apex domain (`ben.dev`), create four `A` records and four `AAAA` records
pointing at GitHub's Pages servers:

```
A      185.199.108.153     AAAA   2606:50c0:8000::153
A      185.199.109.153     AAAA   2606:50c0:8001::153
A      185.199.110.153     AAAA   2606:50c0:8002::153
A      185.199.111.153     AAAA   2606:50c0:8003::153
```

For a subdomain (`www.ben.dev`), one `CNAME` record to `beeeeen.github.io.`
instead.

> These addresses are GitHub's published Pages IPs. Confirm them against
> <https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site>
> before relying on them — they change rarely, but they do change.

## 4. Enable HTTPS

In **Settings → Pages**, enter the domain, wait for the DNS check to pass, then
tick **Enforce HTTPS**. The certificate is issued automatically and takes a few
minutes. Do not skip this: without it the site is served over plain HTTP.

## 5. Verify

```bash
curl -sI https://ben.dev | head -1                 # expect 200
curl -s  https://ben.dev | grep -o '<link rel="canonical"[^>]*>'
dig +short ben.dev                                  # expect the four A records
```

`beeeeen.github.io` keeps working afterwards — GitHub redirects it to the custom
domain, so old links do not break.
