# kickside/hub

The module-management surface for a KickSide app: a self-contained web component
(`kickside-hub`) that mounts as a **System** tab (labeled Modules) and drives the
keeper hub.

It browses the hub catalog (scoped to project tags or the full hub), shows a
per-module detail page (README, provided entries, versions), plans transitive
installs and binds their requirements, runs install / update / uninstall with a
migration policy, and lists installed modules.

## Shape

- `src/_index.yaml` — namespace `kickside.hub`. Declares the UI mount
  (`fs.directory` + `http.static`), the `view.component`, and a `ui.settings_tab`
  so the System page discovers the tab without any app-side edit.
- `ui/` — the Vue 3 web component. Builds to `static/index.js`.

## Data

Package and registry data comes from Keeper — the Hub API
(`/api/v1/keeper/hub/*`), the registry-entry search
(`/api/v1/keeper/registry/entries`), and `/api/v1/user/me`. This module ships no
package-lifecycle backend: Keeper owns that boundary. Hub supplies its own
Hub credential, required-setup, instrument-recommendation, and requirement-
resolution endpoints, as well as the static bundle and System tab.

The onboarding component (the setup Modules step) discovers profiles from
`registry.entry` declarations with `meta.type: kickside.hub:onboarding_profile`.
Display fields and ordered package roots are entry data; source ownership is
never inferred from `meta.module` or a hard-coded namespace. The Hub owns this
consumer contract but ships no concrete profiles: the consuming application or
another composition module declares them. Package roots are component
identities, never version pins; Keeper resolves the current installable
versions when each package is planned.

`placement` decides where a profile appears:

- `offer` (the default): one job on the "What you want to do" tab. `packages`
  install when it is picked, `addons` are optional switches inside it, and each
  `choose_one` group (`id`, `title`, `description`, `options`) picks at most one
  provider; choosing none defers the choice. `selected: true` preselects it. An
  add-on with `needs_model: <capability>` stays disabled until the app host
  reports a configured model with that capability through the
  `instrumentModelCapabilities` event.
- `included`: ships with the base install and is listed as already included.
  A package the installed graph lacks joins the install list.
- `connection`: an app that needs an outside account (`needs_account: true`),
  grouped by `group` on the "Connect apps" tab and never preselected.
- `administrator`: installed later from System → Modules; its packages are left
  out of "Browse everything".

A profile with `within: <offer>` carries a signup journey card whose packages
are a choice inside that offer and is not rendered on its own.

The step renders from the declarations alone. The installed graph, the Hub
catalog and private organizations load in the background; the review marks a
declared package the catalog cannot provide (or, for `public_only` profiles, a
package without a public release) and leaves it out of the install.

Discovery uses the filtered registry list endpoint for profile IDs, then reads
each full registry entry from the single-entry endpoint. This is deliberate: the
list response is a summary (`id`, `kind`, `meta`) and does not expose entry data.

## Build

```bash
make build      # cd ui && npm install && npm run build  -> static/index.js
make lint       # wippy lint
```
