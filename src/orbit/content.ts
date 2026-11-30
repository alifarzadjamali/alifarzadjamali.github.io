/**
 * ORBIT lab content. Everything the pages say lives here.
 * Source: ORBIT_presentation_v4.pptx and its speaker notes (from the Proposal to Establish the ORBIT Lab).
 * DRAFT: items marked TODO still need details from the team before this goes public.
 */

export const lab = {
  name: 'ORBIT',
  longName: 'Observation of Reasoning Bias in Intelligent Technologies',
  // the five words behind the acronym, first letter first
  acronym: [
    ['O', 'bservation', 'We watch what models actually do with evidence.'],
    ['R', 'easoning', 'How a model reads, weighs and updates what it is given.'],
    ['B', 'ias', 'Repeated patterns of mistakes, not one-off errors.'],
    ['I', 'ntelligent', 'Language models, AI agents and the tools built on them.'],
    ['T', 'echnologies', 'Tested in the places they are used: law, hiring, education.'],
  ] as const,
  question: 'How can we properly understand, measure and reduce bias and poor reasoning in AI systems?',
  university: 'University of Salford',
  city: 'Manchester',
  // TODO: lab email address. Until it exists the contact page shows "coming soon".
  email: '',
}

export const problem = {
  term: 'Reasoning bias',
  definition: 'A repeated pattern of mistakes in how AI reads, weighs or updates evidence. The result is a decision that the facts alone do not support.',
  note: 'We use the term for what we can see in a model’s behaviour. We do not claim to see everything that happens inside the model.',
  expectation: 'A model we can trust should use the important evidence in the same way every time, and change its answer when the evidence gets weaker or out of date, not just because the order of the evidence changed.',
}

export const statement = {
  lead: 'Responsible AI should check how a decision is made.',
  punch: 'A good-looking answer is not enough.',
}

export type Area = { id: string; number: string; title: string; short: string; question: string; body: string; examples: string[] }
export const areas: Area[] = [
  {
    id: 'reasoning', number: '01', title: 'AI reasoning & bias', short: 'Reasoning & evidence',
    question: 'How do models weigh conflicting evidence, revise their conclusions and treat facts that mean the same thing?',
    body: 'We study the patterns in how language models use evidence: where it sits in the context, how recent it is, and whether two ways of saying the same fact lead to the same answer.',
    examples: ['Position effects in long contexts', 'Recency bias when evidence changes', 'Self-evaluation bias in model judges'],
  },
  {
    id: 'auditing', number: '02', title: 'Auditing, benchmarking & ethical stress testing', short: 'Auditing & stress tests',
    question: 'Do judgements stay fair and consistent when the cultural or contextual details change?',
    body: 'We build tests that change one thing at a time and check whether the model’s judgement moves when it should not. Benchmarks make the results comparable across models.',
    examples: ['Counterfactual stress tests', 'Fairness across cultures', 'Benchmarks others can rerun'],
  },
  {
    id: 'agents', number: '03', title: 'Discussion between AI agents', short: 'Multi-agent reasoning',
    question: 'When does disagreement between agents expose bias, and when does agreement make it worse?',
    body: 'When AI agents discuss a problem they might reduce bias, or they might repeat it or make it worse. We test for both, instead of assuming that more agents means better answers.',
    examples: ['Deliberation and consensus', 'Homogenisation of agent outputs', 'Verifiable multi-agent reasoning'],
  },
  {
    id: 'applications', number: '04', title: 'Testing in real-world use', short: 'Real-world use cases',
    question: 'Do the methods hold up in the places where AI decisions affect people?',
    body: 'We take the methods into settings where a biased decision has real costs, working with partners who use these systems every day.',
    examples: ['Legal sector', 'Hiring and HR', 'Education', 'Insurance', 'Multimodal AI'],
  },
]

export const journey = [
  { step: 'EXPLAIN', title: 'PhD in explainable AI', text: 'Understanding and communicating how AI systems reach decisions.' },
  { step: 'QUESTION FAIRNESS', title: 'PhD supervision in AI fairness', text: 'Fairness in AI-supported hiring.' },
  { step: 'TRANSLATE', title: 'AIMA, through Innovate UK ICURe', text: 'A route towards fair and open recruitment.' },
  { step: 'DEPLOY', title: 'Funded ethical-AI work', text: 'Leading an Innovate UK Smart Grant on ethical AI in the legal sector.' },
]

export type Funded = { years: string; funder: string; title: string; current?: boolean }
export const funded: Funded[] = [
  { years: '2025', funder: 'UoE', title: 'Towards Inclusive AI: Investigating Fairness in Emotion Recognition Algorithms Across Cultures' },
  { years: '2026', funder: 'Informatics', title: 'Bridging the AI Adoption Gap in Underrepresented Communities' },
  { years: '2026–27', funder: 'Innovate UK AKT', title: 'Exploring reasoning bias in an AI tool for the legal sector', current: true },
]

// Publication status not yet checked outside the team, so these are "research outputs", not "publications".
export type Output = { id: string; hero: string; title: string; expand?: string; tag: string; area: string }
export const outputs: Output[] = [
  { id: 'self-eval', hero: 'Self-evaluation bias', title: 'Self-Evaluation Bias in Large Language Models', tag: '2026', area: 'reasoning' },
  { id: 'river', hero: 'RIVER', title: 'A solution to mitigating recency bias in LLMs', expand: 'Knowing when to revise: recency-invariant, validity-sensitive evidence revision for multi-turn RAG', tag: 'Research output', area: 'reasoning' },
  { id: 'homogenisation', hero: 'Homogenisation', title: 'Exploring the risk of homogenisation in AI agents', tag: 'Research output', area: 'agents' },
  { id: 'lens', hero: 'LENS', title: 'Language-models Exploration of Noetic Structures', tag: 'Research output', area: 'reasoning' },
]

export const next = {
  label: 'New grant application · in progress',
  title: 'Verifiable Multi-Agent Reasoning over Conflicting, Time-Varying Evidence',
  question: 'Evidence can disagree, and it can change over time. Can a team of AI agents still reason in a way we can check?',
  caveat: 'Still in progress. We make no claim yet about how well it works.',
}

// TODO: roles, short bios and photos. The deck only lists names.
export type Member = { name: string; initials: string; role?: string; photo?: string }
export const team: Member[] = [
  { name: 'Taha Mansouri', initials: 'TM' },
  { name: 'Mo Saraee', initials: 'MS' },
  { name: 'Nathan Topping', initials: 'NT' },
  { name: 'Kaveh Kiani', initials: 'KK' },
  { name: 'Shadab Mashuk', initials: 'SM' },
]

export const reading = [
  { cite: 'Liu, N. F., et al. (2024). Lost in the Middle: How Language Models Use Long Contexts. TACL 12, 157–173.', doi: '10.1162/tacl_a_00638' },
  { cite: 'Wu, et al. (2025). Does Reasoning Introduce Bias? A Study of Social Bias Evaluation and Mitigation in LLM Reasoning. Findings of EMNLP.', doi: '10.18653/v1/2025.findings-emnlp.1006' },
]

export const join = [
  { id: 'phd', kicker: 'PhD & MPhil', title: 'Study with us', text: 'Interested in reasoning, bias or multi-agent AI? Talk to us about research degrees at Salford.' },
  { id: 'industry', kicker: 'Industry', title: 'Test your AI with us', text: 'Bring a real system and a real question. We design the stress tests and audits together.' },
  { id: 'academic', kicker: 'Academia', title: 'Collaborate', text: 'Shared benchmarks, joint papers and grant applications with groups working on trustworthy AI.' },
]
