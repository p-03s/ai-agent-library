# AI Agent Tools Library

A searchable, structured catalogue of AI-agent tools and related resources, designed for use on Android and desktop browsers.

## Project goals

- Organise resources from the [Awesome AI Agent Tools catalogue](https://awesome-ai-agent-tools.vercel.app/).
- Preserve each source entry's original name, category, description, and source links.
- Support search, category filters, and structured JSON import/export.
- Provide a lightweight web interface that works on mobile screens.
- Prepare optional Google Drive synchronisation using the Google Drive API.

## Catalogue sections

The catalogue is organised around these sections:

- Skills
- MCP Servers
- Agent Loops
- Subagents
- Hooks
- Plugins
- Prompts
- Tools
- Mods

The complete source dataset has **not yet been imported**. Counts and compatibility claims will only be published after extraction and validation against a recorded upstream revision.

## Data model

Entries may contain the following fields where the upstream source provides them:

| Field | Purpose |
| --- | --- |
| `id` | Stable local identifier |
| `name` | Resource name |
| `category` | Catalogue section |
| `description` | What the resource does |
| `repository_url` | Original source repository |
| `website_url` | Official website or documentation |
| `install` | Source-documented installation instructions |
| `platforms` | Explicitly documented platform support |
| `license` | License identifier or source text |
| `source_url` | Upstream catalogue entry |
| `verified_at` | Date of last source verification |

Fields are optional when the source does not provide reliable information. Installation commands, platform support, authentication requirements, and security properties must not be inferred.

## Data integrity

- Keep upstream URLs and provenance with each entry.
- Record the upstream revision or retrieval date for each import.
- Distinguish missing information from a confirmed unsupported feature.
- Do not treat catalogue inclusion as a security audit or Android compatibility guarantee.
- Review MCP configuration and permissions from each project's own documentation before use.

## Google Drive

Google Drive synchronisation is planned as an optional feature. It is not enabled until the web app is deployed over HTTPS, its OAuth JavaScript origin is configured, and sign-in plus file read/write behaviour has been tested.

The browser application must not contain a Google OAuth client secret. The intended least-privilege scope is `drive.file`.

## Development status

**Initial repository created.** The application interface, validated catalogue import, deployment workflow, and Google Drive integration are still to be implemented and tested.

## Licence

No project licence has been selected yet. Until one is added, do not assume this repository grants permission to reuse its code. Upstream resources retain their own licences and terms.
