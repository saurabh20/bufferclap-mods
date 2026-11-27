import { atom, read, update } from 'claude-code'
import type { Register } from 'claude-code'

const PANE = 'mel-playbook'
const TITLE = 'Marketing Engineering Playbook'

const section = atom({ plugin: 'marketing-engineering-playbook', key: 'section' } as const, 'principles')
const stage = atom({ plugin: 'marketing-engineering-playbook', key: 'stage' } as const, 0)
const isBandHidden = atom({ plugin: 'marketing-engineering-playbook', key: 'isBandHidden' } as const, false)
const checks = atom({ plugin: 'marketing-engineering-playbook', key: 'checks' } as const, {})
const page = atom({ plugin: 'marketing-engineering-playbook', key: 'page' } as const, 0)

// Checklist per MELC stage (same order as STAGES). Keys are `${stage}:${item}`.
export const CHECKLISTS: string[][] = [
  ['Problem, customer and funnel stage written down', 'Current process and manual effort measured', 'Data sources inventoried', 'Constraints named (privacy, accuracy, brand, approvals)', 'Marketing Problem Brief signed off'],
  ['Trigger, inputs and outputs specified', 'AI reasoning tasks and tool actions listed', 'Human approval points and failure conditions defined', 'Eval criteria, KPI and cost budget set', 'Owner and rollback strategy named'],
  ['Layers mapped: experience, workflow, AI, knowledge, data, integration', 'Observability and evaluation layers planned', 'Deterministic vs AI steps decided', 'Privacy and security constraints reflected'],
  ['Smallest end-to-end workflow built on real data', 'Assumptions and failure cases recorded', 'Time-box and go/no-go threshold set', 'Go/no-go decision made'],
  ['Code in Git with secrets management', 'Structured outputs, retries and error handling', 'Cost controls and guardrails in place', 'Prompts/skills versioned', 'Documentation written'],
  ['Functional tests pass', 'Data tests pass (inputs match source systems)', 'Brand and safety/compliance checks pass', 'Failure paths fail safely'],
  ['Evaluation dataset built from representative cases', 'Scorecard run (facts, persona, pain, evidence, personalization, brand, hallucination, spam)', 'Release thresholds met (e.g. accuracy >=95%, hallucination <2%)', 'Human approval rate measured'],
  ['Dev, staging and prod environments used', 'Regression evals pass on a fixed dataset', 'Human approval enabled for high-risk actions', 'Canary or limited rollout done', 'Rollback instructions written'],
  ['Reliability, cost and failure dashboards live', 'AI quality and hallucination monitored', 'Adoption and approval rate tracked', 'Alerts and incident owner defined'],
  ['Business hypothesis and KPI baseline recorded', 'Impact measured with a defensible method', 'Hours saved and cost per workflow verified', 'Impact report shared'],
  ['Successful and failed examples captured', 'Improvement backlog written', 'Prompt/skill changes made only via controlled releases', 'Next experiment chosen'],
  ['Reusable template or platform capability extracted', 'Usage by a second team confirmed', 'Portfolio decision: scale, improve, pause or retire', 'System #2 identified'],
]
const PER_PAGE = 6

// MELC: [name, primary question, key deliverable]
export const STAGES: [string, string, string][] = [
  ['Discover', 'What problem is worth solving?', 'Marketing Problem Brief'],
  ['Define', 'What exactly must the system achieve?', 'Marketing System Specification'],
  ['Design', 'How do data, AI, workflow and humans interact?', 'System Architecture'],
  ['Prototype', 'Can we prove the workflow quickly?', 'Working Prototype'],
  ['Build', 'Can we make it reliable and reusable?', 'Production System'],
  ['Test', 'Does it function and fail safely?', 'QA/Test Suite'],
  ['Evaluate', 'Is AI output accurate and useful?', 'Evaluation Dataset + Scorecard'],
  ['Deploy', 'Can we release safely?', 'Production Release'],
  ['Observe', 'What is happening in production?', 'Observability Dashboard'],
  ['Measure', 'Is it improving the business KPI?', 'Impact Report'],
  ['Learn', 'What should change?', 'Experiment / Improvement Backlog'],
  ['Scale', 'Can others reuse it?', 'Reusable Capability / Platform'],
]

type Section = { id: string; label: string; lines: string[] }

export const SECTIONS: Section[] = [
  {
    id: 'principles',
    label: 'Principles',
    lines: [
      'North Star: Don\'t automate marketing tasks. Engineer marketing systems.',
      '1. Start with a business problem, not an AI tool.',
      '2. Design the system before selecting the technology.',
      '3. Treat data quality as a first-class product requirement.',
      '4. Use AI where judgment, synthesis, personalization, classification or orchestration creates leverage.',
      '5. Keep humans in the loop where errors are expensive, irreversible, regulated or brand-sensitive.',
      '6. Every production AI system needs evaluation, observability, ownership and rollback.',
      '7. Version prompts, skills, context, workflows, code, datasets and evaluations.',
      '8. Measure business impact, not the number of automations or prompts.',
      '9. Build once, productize, reuse, and scale.',
      '10. Retire systems that do not create measurable value.',
    ],
  },
  {
    id: 'melc',
    label: 'Lifecycle',
    lines: STAGES.map(
      ([n, q, d], i) => `${i + 1}. ${n}: ${q}  ->  ${d}`,
    ),
  },
  {
    id: 'stages',
    label: 'Stage playbook',
    lines: [
      'Discover: customer interviews, CRM, tickets, reviews, behavior, competitors, AI-search. AI extracts pain points, clusters language, finds buying signals -> Customer Truth layer.',
      'Define: Marketing System Spec = problem, owner, trigger, inputs, AI tasks, tools, approval points, outputs, failure conditions, eval criteria, KPI, cost budget, privacy limits, rollback.',
      'Design layers: Experience, Workflow, AI, Knowledge, Data, Integration, Observability, Evaluation.',
      'Prototype: smallest end-to-end workflow, representative data, time-boxed, go/no-go threshold set up front.',
      'Build: Git, Python/TS, SQL, APIs, OAuth, logging, secrets, tests, retries, cost controls. AI: structured outputs, tool calling, RAG where justified, guardrails, prompt versioning, model routing.',
      'Test + Evaluate: functional, data, AI quality, brand, safety/compliance, business. Score facts, persona, pain relevance, evidence, personalization, brand, hallucination risk, spam risk (0-5).',
      'Release thresholds example: factual accuracy >=95%, evidence coverage >=90%, hallucination <2%, human approval >=85%, cost per workflow within budget.',
      'Deploy: Dev -> Staging -> Prod. Version everything, run regression evals, human approval for high-risk actions, canary rollout, rollback instructions.',
      'Observe: reliability, AI quality, cost, adoption, marketing KPIs, productivity.',
      'Measure/Learn/Scale: BUILD > RUN > MEASURE > LEARN > CHANGE > EVALUATE > DEPLOY. Promote reusable workflows; retire weak ones.',
    ],
  },
  {
    id: 'systems',
    label: 'Systems',
    lines: [
      '1 Customer Intelligence: calls + CRM + support + reviews -> AI extraction -> Customer Truth Layer -> insights and alerts.',
      '2 Content Intelligence Engine: customer truth + expertise -> plan -> generate -> editorial review -> distribute -> feedback.',
      '3 GTM Signal Engine: signals -> account scoring -> enrichment -> research -> recommendation -> human approval -> CRM -> measure.',
      '4 Experimentation Engine: hypothesis -> variants -> controlled launch -> measure -> decide -> knowledge base.',
      '5 AI Search / Discovery Engine: query universe -> visibility monitoring -> citation analysis -> content gaps -> fixes -> measure.',
      '6 Growth Intelligence Cockpit: pipeline + campaigns + insights + experiments + AI-search -> anomaly detection -> explanation -> actions.',
    ],
  },
  {
    id: 'repo',
    label: 'Repo & roles',
    lines: [
      'marketing-ai/: agents, prompts, skills, context, workflows, integrations, evals, datasets, experiments, analytics, docs, governance.',
      'Policy: every production agent has an owner; every prompt/skill change has a version; every important system has a regression dataset; every external action has documented permissions; retired systems stay documented.',
      'Skill ladder: 1 AI Assisted, 2 Workflow Builder, 3 Agent Builder, 4 Adaptive Systems, 5 AI Marketing Platform.',
      'Career: ME I (automation+analytics), ME II (AI systems), Senior (architecture), Staff (platform), Principal (transformation).',
      'Hiring weights: Marketing 20, AI/agents 20, Data 15, Software 15, Experimentation 10, Systems 10, Communication 5, Governance 5.',
    ],
  },
  {
    id: 'plan',
    label: '90-day plan',
    lines: [
      'Days 1-30 Understand: map funnel, inventory data sources, interview teams, list top 10 friction workflows, pick one system with KPI and owner, set up repo and governance baseline.',
      'Days 31-60 Build: prototype end to end, integrations and pipeline, prompt/skill/context assets, eval dataset and QA, human approval and observability, small pilot.',
      'Days 61-90 Productize: go to production, measure adoption/quality/cost/impact, document architecture and runbook, templatize, pick system #2, present quarterly roadmap.',
    ],
  },
  {
    id: 'governance',
    label: 'Governance',
    lines: [
      'Owner: named accountable owner and escalation path.',
      'Data: approved sources, access controls, quality checks.',
      'Model: document provider and intended use.',
      'Prompts/skills: versioned and reviewed.',
      'Tools: explicit permissions and allowed actions.',
      'Human approval: required for high-risk or irreversible actions.',
      'Evaluation: regression dataset and release threshold.',
      'Observability: logs/traces, cost and failure monitoring.',
      'Security: secrets, auth, least privilege. Privacy: minimization, retention, policy.',
      'Rollback: known disable/revert procedure. Incident response: owner, severity, postmortem.',
    ],
  },
  {
    id: 'scorecard',
    label: 'Scorecard & cadence',
    lines: [
      'Scorecard: systems shipped, adoption, hours returned, revenue impact, learning velocity, reliability, AI quality, cost efficiency, reusability, time-to-production.',
      'Cadence: weekly health + experiment review; biweekly release review; monthly business impact; quarterly portfolio review (scale / improve / retire).',
      'Portfolio test: Is it used? accurate? safe? saving time? improving a KPI? reusable? Scale, improve, pause or retire?',
    ],
  },
]

const doneCount = (c: Record<string, boolean>, st: number) =>
  CHECKLISTS[st]!.filter((_, i) => c[`${st}:${i}`]).length

const stageName = (i: number) => STAGES[Math.max(0, Math.min(STAGES.length - 1, i))]![0]

async function setStage($: any, n: number) {
  await update($, stage, () => n)
  await $.store.set('stage', n)
}

async function toggle($: any, st: number, item: number) {
  const cur = await read($, checks)
  const key = `${st}:${item}`
  const next = { ...cur, [key]: !cur[key] }
  await update($, checks, () => next)
  await $.store.set('checks', next)
}

async function checklistText($: any, st: number) {
  const c = await read($, checks)
  const [name] = STAGES[st]!
  const rows = CHECKLISTS[st]!.map((t, i) => `${i + 1}. [${c[`${st}:${i}`] ? 'x' : ' '}] ${t}`)
  return `Checklist, stage ${st + 1}/12 ${name} (${doneCount(c, st)}/${rows.length} done)\n${rows.join('\n')}\nToggle: /mel check <number>`
}


export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'mel',
      description: 'Open the Marketing Engineering Playbook pane',
    })
    const savedChecks = await $.store.get('checks')
    if (savedChecks && typeof savedChecks === 'object') {
      await update($, checks, () => savedChecks as Record<string, boolean>)
    }
    const savedStage = await $.store.get('stage')
    if (typeof savedStage === 'number' && savedStage >= 0 && savedStage < STAGES.length) {
      await update($, stage, () => savedStage)
    }
    void $.ui.open({ id: PANE, title: TITLE })

    return next(e)
  })

  on('command.run', { command: 'mel' }, async ($, e) => {
    const arg = e.args.trim().toLowerCase()
    const ids = SECTIONS.map(s => s.id).join(', ')
    const stageMatch = /^stage\s+(\d+)$/.exec(arg)
    const checkMatch = /^check(?:\s+(\d+))?$/.exec(arg)

    if (arg === 'reset') {
      await update($, checks, () => ({}))
      await $.store.set('checks', {})
      await setStage($, 0)
      return { text: 'Playbook progress reset: stage 1/12, all checklist items cleared.' }
    }

    if (stageMatch) {
      const n = Math.max(1, Math.min(STAGES.length, Number(stageMatch[1]))) - 1
      await setStage($, n)
      const [name, question, deliverable] = STAGES[n]!
      return { text: `MELC stage ${n + 1}/12: ${name}\n${question}\nDeliverable: ${deliverable}` }
    }

    if (checkMatch) {
      const st = await read($, stage)
      const item = checkMatch[1] ? Number(checkMatch[1]) - 1 : -1
      if (item >= 0 && item < CHECKLISTS[st]!.length) {
        await toggle($, st, item)
      }
      return { text: await checklistText($, st) }
    }

    const found = SECTIONS.find(s => s.id === arg)
    if (found) {
      await update($, section, () => found.id)
      await update($, page, () => 0)
      return { text: `${found.label}\n\n${found.lines.join('\n')}` }
    }

    await $.ui.open({ id: PANE, title: TITLE })
    await update($, isBandHidden, () => false)
    const active = await read($, stage)
    const c = await read($, checks)
    return {
      text: `Marketing Engineering Playbook (pane opened if your terminal supports it).\nCurrent stage: ${active + 1}/12 ${stageName(active)} (${doneCount(c, active)}/${CHECKLISTS[active]!.length} checklist items done).\nText mode: /mel <section> with one of: ${ids}. Stage: /mel stage <1-12>. Checklist: /mel check [n]. Clear everything: /mel reset.`,
    }
  })

  on('ui.render', { component: 'Pane', requestId: PANE }, async ($, e) => {
    const { Box, Text, Button } = $.ui.resolve(e)
    const current = await read($, section)
    const active = await read($, stage)
    const c = await read($, checks)
    const pg = await read($, page)
    const isChecklist = current === 'checklist'
    const found = SECTIONS.find(s => s.id === current) ?? SECTIONS[0]!
    const lines = found.lines
    const pages = Math.max(1, Math.ceil(lines.length / PER_PAGE))
    const at = Math.min(pg, pages - 1)
    const view = lines.slice(at * PER_PAGE, at * PER_PAGE + PER_PAGE)
    const goto = (id: string) => async () => {
      await update($, section, () => id)
      await update($, page, () => 0)
    }

    return (
      <Box flexDirection="column">
        <Text bold>Don't automate marketing tasks. Engineer marketing systems.</Text>
        <Box flexWrap="wrap">
          <Button
            key="sec-checklist"
            label={isChecklist ? '* Checklist' : 'Checklist'}
            onPress={goto('checklist')}
          />
          {SECTIONS.map(s => (
            <Button
              key={`sec-${s.id}`}
              label={!isChecklist && s.id === found.id ? `* ${s.label}` : s.label}
              onPress={goto(s.id)}
            />
          ))}
        </Box>
        {isChecklist ? (
          <Box flexDirection="column">
            <Text bold color="cyan">
              Stage {active + 1}/12 {stageName(active)}: {doneCount(c, active)}/{CHECKLISTS[active]!.length} done
            </Text>
            {CHECKLISTS[active]!.map((t, i) => (
              <Button
                key={`chk-${i}`}
                label={`${c[`${active}:${i}`] ? '[x]' : '[ ]'} ${t}`}
                onPress={() => toggle($, active, i)}
              />
            ))}
          </Box>
        ) : (
          <Box flexDirection="column">
            <Text bold color="cyan">
              {found.label} ({at + 1}/{pages})
            </Text>
            {view.map((line, i) => (
              <Text key={`l-${at}-${i}`}>{line}</Text>
            ))}
            {pages > 1 && (
              <Box>
                <Button key="pg-prev" label="< Prev" onPress={() => update($, page, n => Math.max(0, n - 1))} />
                <Button key="pg-next" label="Next >" onPress={() => update($, page, n => Math.min(pages - 1, n + 1))} />
              </Box>
            )}
          </Box>
        )}
        <Box flexDirection="column">
          <Text bold>Where is this work right now?</Text>
          <Box flexWrap="wrap">
            {STAGES.map(([name], i) => (
              <Button
                key={`stage-${i}`}
                label={i === active ? `[${name}]` : name}
                onPress={() => setStage($, i)}
              />
            ))}
          </Box>
        </Box>
      </Box>
    )
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    if (e.props.hasSurvey || (await read($, isBandHidden))) {
      return next(e)
    }
    const active = await read($, stage)
    const c = await read($, checks)
    const [name, question, deliverable] = STAGES[active]!
    const { Box, Text, Button } = $.ui.resolve(e)

    const cols = (e.props as { bodyColumns?: number }).bodyColumns ?? e.viewport?.columns ?? 80
    const isWide = cols >= 120

    // Buttons come first so a narrow terminal clips the description, never the buttons.
    return (
      <Box>
        <Text color="cyan">MELC {active + 1}/12 {name} {doneCount(c, active)}/{CHECKLISTS[active]!.length} </Text>
        <Button key="prev" label="<" onPress={() => setStage($, Math.max(0, active - 1))} />
        <Button
          key="next"
          label={`> ${stageName(active + 1)}`}
          onPress={() => setStage($, Math.min(STAGES.length - 1, active + 1))}
        />
        <Button key="open" label="Playbook" onPress={() => $.ui.open({ id: PANE, title: TITLE })} />
        <Button key="hide" label="Hide" onPress={() => update($, isBandHidden, () => true)} />
        {isWide && (
          <Text dimColor> {question} Deliverable: {deliverable}</Text>
        )}
      </Box>
    )
  })
}
