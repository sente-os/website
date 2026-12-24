# getsente.io

**The website of [Sente](https://getsente.io), native apps for [Haiku](https://www.haiku-os.org).**

The site is where people meet Sente's apps: what each one does, how it looks,
what is new in it, and how to get it on Haiku or [air/OS](https://airos.works).

[![pages](https://img.shields.io/github/actions/workflow/status/sente-os/website/pages.yml?branch=main&label=pages)](https://github.com/sente-os/website/actions/workflows/pages.yml)
![For Haiku](https://img.shields.io/badge/for-Haiku-f2cb5c)

<p align="center"><a href="https://getsente.io"><img src=".github/screenshot.jpg" width="820" alt="The home page: “Modern. Coherent. Haiku.” over three Haiku desktops with Sente's apps open"></a></p>

## What is on it

- **[The home page](https://getsente.io)**: Sente in a few words, its apps, and the ways to install them.
- **A page for each app**, as [Bento's](https://getsente.io/apps/bento/): its windows, its features, its downloads and what is new in it.
- **[Support](https://getsente.io/support/)**: what Sente believes, where it is going, and how to help.
- **[Credits](https://getsente.io/credits/)**: whose work the pictures show.

## Running it

It is built with [Astro](https://astro.build) and
[Tailwind](https://tailwindcss.com), and needs Node 24.

```sh
make setup    # once
make dev      # the site, on http://localhost:4321
make check    # type-check it
make build    # build it into dist/
```

A build reads each app's version, downloads and changes from GitHub. A push to
`main` publishes the site.

## Contributing

See [AGENTS.md](AGENTS.md). What the site says is ruled by
[PRODUCT.md](PRODUCT.md), and how it looks by [DESIGN.md](DESIGN.md).

Sente is an independent project, and no part of the Haiku Project.
