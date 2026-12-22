<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/kicksideai/docs/main/getting-started/assets/brand/kickside-logo-dark.png">
  <img src="https://raw.githubusercontent.com/kicksideai/docs/main/getting-started/assets/brand/kickside-logo-light.png" alt="KickSide" width="320">
</picture>

# KickSide

The runnable KickSide application and its Lua core and platform modules. The application combines an agent chat, sessions, knowledge, uploads, connections, typed workspace components, and durable automations.

- `app/` composes the application and builds its web interface.
- `core/` provides component ownership, contracts, execution, jobs, threads, and events.
- `platform/` provides the agent, connection, model, knowledge, workflow, security, and other application modules.

## Run

One command installs the Wippy CLI when it is missing, creates the encryption key for the installation, and starts KickSide in a `kickside` folder of the current directory.

macOS and Linux:

```sh
curl -fsSL https://raw.githubusercontent.com/kicksideai/kickside/main/install.sh | bash
```

Windows PowerShell:

```powershell
irm https://raw.githubusercontent.com/kicksideai/kickside/main/install.ps1 | iex
```

Running the command again in the same place keeps the installation and its key. Run it in a folder that no sync service manages: in one that iCloud, OneDrive or Dropbox syncs, such as the Desktop of many computers, the script stops before it installs anything and names the line to run instead. To pass options to `wippy run`, add them after the script: `... | bash -s -- --set vars.local_port=9090 --set vars.local_public_api_url=http://localhost:9090`, or on Windows `& ([scriptblock]::Create((irm https://raw.githubusercontent.com/kicksideai/kickside/main/install.ps1))) --set vars.local_port=9090 --set vars.local_public_api_url=http://localhost:9090`.

To start by hand, install the [Wippy CLI](https://wippy.ai/en/start/installation/), write `ENCRYPTION_KEY=` followed by 64 hexadecimal characters (`openssl rand -hex 32`) to `.wippy/.env` in an empty folder, and run `wippy run kickside/kickside -c --profile quickstart` there.

Open `http://localhost:8085` on the same machine, create the administrator account, and setup continues on the same page with the workspace, AI model and modules. The [installation guide](https://github.com/kicksideai/docs/blob/main/getting-started/index.md) covers the rest.

![KickSide with fictional demonstration data: an agent chat, the CRM pipeline, a visual workflow, and a knowledge base](https://raw.githubusercontent.com/kicksideai/docs/main/assets/readme/kickside-overview.webp)

See the [module authoring guide](https://github.com/kicksideai/docs/blob/main/building-modules/index.md) to extend the application. Dashboard, Research, first-agent onboarding, and SSO live in [components](https://github.com/kicksideai/components).

License: [KickSide Community License 1.0](LICENSE.md) · [Third-party notices](THIRD_PARTY_NOTICES.md).

[Documentation](https://github.com/kicksideai/docs) · [KickSide](https://kickside.ai)
