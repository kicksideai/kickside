<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
// Crisp theme-aware visual overview of KickSide's flagship capabilities.
// All mini-UI previews are rendered with semantic CSS tokens (--kx-* / --p-*)
// so they adapt cleanly to both light and dark themes and load offline with
// zero external image dependencies.
interface ShowcaseCard {
  id: 'docs' | 'wiki' | 'dashboards' | 'workflows' | 'boards' | 'agents'
  title: string
  description: string
}

const CARDS: ShowcaseCard[] = [
  {
    id: 'docs',
    title: 'Live document editing',
    description: 'Write together in real time with comments, blocks, and version history.',
  },
  {
    id: 'wiki',
    title: 'Wiki knowledge bases',
    description: 'Link concepts with backlinks, semantic search, and Wiki MCP access.',
  },
  {
    id: 'dashboards',
    title: 'Dynamic dashboards',
    description: 'Track live KPIs, charts, and workflow-powered widgets in one view.',
  },
  {
    id: 'workflows',
    title: 'Visual workflows',
    description: 'Automate triggers, branching steps, schedules, and approvals.',
  },
  {
    id: 'boards',
    title: 'CRM & work boards',
    description: 'Run deals, tickets, and backlogs on structured kanban pipelines.',
  },
  {
    id: 'agents',
    title: 'AI agents & MCP',
    description: 'Pair autonomous agents with Slack, GitHub, mail, and IDE tools.',
  },
]
</script>

<template>
  <section class="fr-showcase" aria-labelledby="fr-showcase-title">
    <div class="fr-showcase-head">
      <h2 id="fr-showcase-title">Explore what you can build</h2>
      <p>Install these capabilities from the Modules step or anytime in System → Modules.</p>
    </div>

    <div class="fr-showcase-grid">
      <article v-for="card in CARDS" :key="card.id" class="fr-sc-card" :data-card="card.id">
        <div class="fr-sc-stage" :class="`is-${card.id}`" aria-hidden="true">
          <!-- Live collaborative document editing preview -->
          <div v-if="card.id === 'docs'" class="fr-scene-doc">
            <div class="fr-doc-bar">
              <span class="fr-dot-sm" />
              <span class="fr-pill-line" />
              <span class="fr-avatar-pair">
                <i class="is-a" />
                <i class="is-b" />
              </span>
            </div>
            <div class="fr-doc-page">
              <span class="fr-doc-heading" />
              <span class="fr-doc-line w-90" />
              <div class="fr-doc-cursor-line">
                <span class="fr-doc-line w-62 is-accent" />
                <span class="fr-doc-caret"><em>Alex</em></span>
              </div>
              <span class="fr-doc-line w-78" />
            </div>
          </div>

          <!-- Wiki knowledge graph preview -->
          <div v-else-if="card.id === 'wiki'" class="fr-scene-wiki">
            <svg class="fr-wiki-edges" viewBox="0 0 180 76" fill="none">
              <line x1="42" y1="24" x2="90" y2="38" class="fr-edge" />
              <line x1="138" y1="22" x2="90" y2="38" class="fr-edge" />
              <line x1="90" y1="38" x2="54" y2="60" class="fr-edge" />
              <line x1="90" y1="38" x2="132" y2="58" class="fr-edge" />
            </svg>
            <span class="fr-wiki-node is-hub">[[Wiki]]</span>
            <span class="fr-wiki-node is-tl">Specs</span>
            <span class="fr-wiki-node is-tr">API</span>
            <span class="fr-wiki-node is-bl">Decisions</span>
            <span class="fr-wiki-node is-br">Runbooks</span>
          </div>

          <!-- Dynamic dashboards preview -->
          <div v-else-if="card.id === 'dashboards'" class="fr-scene-dash">
            <div class="fr-dash-kpis">
              <div class="fr-dash-kpi">
                <span class="fr-kpi-val">98.4%</span>
                <span class="fr-kpi-lbl">Uptime</span>
              </div>
              <div class="fr-dash-kpi is-primary">
                <span class="fr-kpi-val">+24%</span>
                <span class="fr-kpi-lbl">Velocity</span>
              </div>
            </div>
            <div class="fr-dash-bars">
              <i style="height: 36%" />
              <i style="height: 58%" />
              <i style="height: 48%" />
              <i style="height: 76%" />
              <i class="is-hi" style="height: 68%" />
              <i class="is-hi" style="height: 94%" />
            </div>
          </div>

          <!-- Visual workflows preview -->
          <div v-else-if="card.id === 'workflows'" class="fr-scene-flow">
            <div class="fr-flow-row">
              <span class="fr-flow-node is-trigger"><i />Trigger</span>
              <span class="fr-flow-wire" />
              <span class="fr-flow-node is-step"><i />Enrich</span>
              <span class="fr-flow-wire" />
              <div class="fr-flow-branch">
                <span class="fr-flow-node is-ok">Approve</span>
                <span class="fr-flow-node is-muted">Notify</span>
              </div>
            </div>
          </div>

          <!-- CRM & work boards preview -->
          <div v-else-if="card.id === 'boards'" class="fr-scene-board">
            <div class="fr-board-col">
              <span class="fr-board-hdr" />
              <div class="fr-board-card"><i class="is-p" /><span /></div>
              <div class="fr-board-card"><i class="is-m" /><span /></div>
            </div>
            <div class="fr-board-col">
              <span class="fr-board-hdr is-active" />
              <div class="fr-board-card is-focus"><i class="is-w" /><span /></div>
              <div class="fr-board-card"><i class="is-p" /><span /></div>
            </div>
            <div class="fr-board-col">
              <span class="fr-board-hdr is-done" />
              <div class="fr-board-card"><i class="is-s" /><span /></div>
            </div>
          </div>

          <!-- AI agents & MCP preview -->
          <div v-else class="fr-scene-agent">
            <div class="fr-agent-bubble">
              <span class="fr-agent-dot" />
              <span class="fr-agent-lines"><i class="w-80" /><i class="w-55" /></span>
            </div>
            <div class="fr-agent-tools">
              <span>Slack</span>
              <span>GitHub</span>
              <span class="is-mcp">MCP</span>
            </div>
          </div>
        </div>

        <div class="fr-sc-copy">
          <h3>{{ card.title }}</h3>
          <p>{{ card.description }}</p>
        </div>
      </article>
    </div>
  </section>
</template>
