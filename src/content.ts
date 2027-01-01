export type Project = {
  number: string
  title: string
  category: string
  summary: string
  detail: string
  results: string
  limitations: string
  image?: string
  imageWidth?: number
  imageHeight?: number
  tags: string[]
  repository: string
  visual: 'fashion' | 'floorplan' | 'fabric' | 'benchmark' | 'language'
  stages: { label: string; description: string }[]
  /** Headline number for the detail page, taken verbatim from `results`. */
  metric?: { value: string; label: string }
}

export type ProjectGroup = { label: string; items: { title: string; summary: string; repository: string }[] }

export type PortfolioContent = {
  name: string
  emailAddress: string
  shortName: string
  role: string
  location: string
  intro: string
  about: string[]
  focus: { label: string; href: string }[]
  projects: Project[]
  /** Every public project, grouped as on the GitHub profile; shown on /projects/. */
  allProjects: ProjectGroup[]
  research: { heading: string; description: string; note: string; items: { tag: string; title: string; meta: string; tone: 'red' | 'cyan' | 'plain'; href?: string }[] }
  record: Record<'years' | 'members' | 'students' | 'degrees' | 'countries', { value: string; label: string; title?: string }>
  experience: { title: string; organization: string; description: string }[]
  education: { title: string; organization: string; dates: string }[]
  teaching: { title: string; organization: string; description: string }
  skills: { label: string; items: string[] }[]
  links: { github: string; linkedin: string; googleScholar: string; orcid: string; email: string }
  cv: { href: string; label: string; note: string }
}

const emailAddress = 'ali292jamali@gmail.com'

export const content: PortfolioContent = {
  name: 'Ali (Farzad) Jamali',
  emailAddress,
  shortName: 'Farzad Jamali',
  role: 'AI & Computer Vision Engineer',
  location: 'Manchester, UK',
  intro: 'I design AI that sees, reads and explains itself: systems tested on real data, honest about their limits, and built to be trusted.',
  about: [
    "I'm Ali, but everyone calls me Farzad, so you'll often see me as Farzad Jamali. I work across applied computer vision, conversational AI and trustworthy AI systems. My projects move from data and models, through evaluation, to scalable commercial use.",
    "I also do research in Computer Science & Artificial Intelligence at the University of Salford, where I submitted my MPhil thesis in November 2026. The aim is to help people use AI more effectively and with more trust.",
  ],
  focus: [
    { label: 'Computer Vision', href: '#project-03' },
    { label: 'LLM & NLP', href: '#project-05' },
    { label: 'Responsible AI', href: '#research' },
  ],
  projects: [
    {
      number: '01',
      title: 'Evidence-based fashion recommender',
      category: 'Multimodal recommendation',
      summary: 'Image and product-text embeddings retrieve fashion items; source-linked styling rules rerank results and support generated explanations.',
      detail: 'The public repository includes the rules and code to generate paired explanations and check their claims. Each run writes its evidence traces locally.',
      results: 'In my thesis experiment across 1,000 test cases, supplying the exact rule trace raised trace-supported claims by 21 percentage points (95% CI 19.7 to 22.4); reranking did not improve retrieval metrics.',
      limitations: 'The rule set has finite coverage, and automated support labels need human validation.',
      tags: ['CLIP', 'Retrieval', 'Reranking', 'Grounded explanations'],
      repository: 'https://github.com/alifarzadjamali/evidence-based-fashion-recommender',
      visual: 'fashion',
      metric: { value: '+21 pp', label: 'trace-supported claims when the exact rule trace is supplied (1,000 test cases)' },
      stages: [
        { label: 'Retrieve', description: 'Match product images and text with multimodal embeddings.' },
        { label: 'Rerank', description: 'Apply source-linked styling rules to the candidate set.' },
        { label: 'Explain', description: 'Generate explanations and check their support against evidence.' },
      ],
    },
    {
      number: '02',
      title: 'Floor-plan document intelligence',
      category: 'Vision + OCR',
      summary: 'A pipeline that turns raster floor plans into five-class segmentation masks, OCR tokens, approximate polygons, and review-aware JSON.',
      detail: 'Uses SegFormer-B0, Tesseract, conservative spatial links, and a local inspection viewer.',
      results: 'Five-class mIoU rose from 0.312 for the classical baseline to 0.577 on held-out data.',
      limitations: 'Geometry is approximate pixel-coordinate output, not CAD or BIM reconstruction.',
      image: '/projects/floor-plan-document-intelligence/result.webp', imageWidth: 2128, imageHeight: 582,
      tags: ['SegFormer', 'OCR', 'Geometry', 'Evaluation'],
      repository: 'https://github.com/alifarzadjamali/floor-plan-document-intelligence',
      visual: 'floorplan',
      metric: { value: '0.577', label: 'five-class mIoU on held-out data, up from 0.312 for the classical baseline' },
      stages: [
        { label: 'Segment', description: 'Predict five classes from a raster floor plan.' },
        { label: 'Read', description: 'Extract text tokens with OCR and conservative spatial links.' },
        { label: 'Review', description: 'Inspect approximate polygons and JSON before use.' },
      ],
    },
    {
      number: '03', title: 'Industrial Fabric Defect Inspection', category: 'Computer vision',
      summary: 'A fabric inspection prototype that identifies defects in woven fabric and marks affected pixels.',
      detail: 'A U-Net with a ResNet-18 encoder produces defect probability maps, with overlapping inference and evaluation on a locked holdout.',
      results: 'On a locked holdout, Dice rose from 0.259 to 0.532 and image-level ROC-AUC reached 0.878.',
      limitations: 'The system remains a research prototype, with missed defects and false alarms.',
      image: '/projects/industrial-fabric-defect-inspection/result.webp', imageWidth: 2200, imageHeight: 753,
      tags: ['U-Net', 'ResNet-18', 'Segmentation', 'AITEX'], repository: 'https://github.com/alifarzadjamali/industrial-fabric-defect-inspection', visual: 'fabric',
      metric: { value: '0.532', label: 'Dice on a locked holdout, up from 0.259; image-level ROC-AUC 0.878' },
      stages: [
        { label: 'Prepare', description: 'Split source images and prepare fabric crops and masks.' },
        { label: 'Inspect', description: 'Predict pixel-level defect probabilities with a U-Net.' },
        { label: 'Evaluate', description: 'Assess segmentation and image-level detection on a locked holdout.' },
      ],
    },
    {
      number: '04', title: 'Fashion Compatibility Benchmark', category: 'Representation learning',
      summary: 'A benchmark comparing 15 frozen image encoders for outfit compatibility prediction and fill-in-the-blank completion.',
      detail: 'Encoders are compared on Polyvore, IQON3000 and POG with a protocol frozen before testing, shared train-only preprocessing, and the same pairwise classifiers. Expert and crowd choices from A100 give an external check.',
      results: 'On Polyvore, the best encoder (SigLIP2-So400m) reached 0.93 ROC-AUC compared with 0.74 for ResNet-50 and 0.85 for DINOv3.',
      limitations: 'Fashion-specialised models were not consistently better; checkpoint comparisons do not isolate training data, architecture, or loss.',
      tags: ['CLIP', 'Representation learning', 'PCA', 'Evaluation'], repository: 'https://github.com/alifarzadjamali/fashion-compatibility-benchmark', visual: 'benchmark',
      metric: { value: '0.93', label: 'ROC-AUC for the best encoder on Polyvore, SigLIP2-So400m, vs 0.74 for ResNet-50' },
      stages: [
        { label: 'Extract', description: 'Extract features from frozen image representations.' },
        { label: 'Train', description: 'Fit preprocessing and a classifier using training data.' },
        { label: 'Compare', description: 'Evaluate outfit compatibility and fill-in-the-blank completion.' },
      ],
    },
    {
      number: '05', title: 'LLM Output Homogenization', category: 'Language model evaluation',
      summary: 'A study of diversity and similarity in human and language-model responses across several tasks.',
      detail: 'The study uses text embeddings, semantic similarity, diversity metrics, and statistical comparisons to examine generated responses.',
      results: 'The clearest human diversity advantage appeared on ESConv and WritingPromptsX; results on physical-reasoning datasets were mixed.',
      limitations: 'Results depend on the embedding model; the current reproduction code does not recreate every part of the published report.',
      tags: ['LLM evaluation', 'Embeddings', 'Semantic similarity', 'Python'], repository: 'https://github.com/alifarzadjamali/LLM-output-homogenization', visual: 'language',
      stages: [
        { label: 'Prepare', description: 'Sample prompts and responses from multiple datasets.' },
        { label: 'Embed', description: 'Represent responses with text embeddings.' },
        { label: 'Compare', description: 'Measure diversity and similarity with statistical checks.' },
      ],
    },
  ],
  allProjects: [
    {
      label: 'Delivered & research',
      items: [
        { title: 'Evidence-based fashion recommender', summary: 'MPhil research: CLIP retrieval, reranking with source-linked rules, and explanations checked against the rule trace.', repository: 'https://github.com/alifarzadjamali/evidence-based-fashion-recommender' },
        { title: 'Fashion compatibility benchmark', summary: '15 frozen image encoders compared for outfit compatibility on Polyvore, IQON3000 and POG, with a human-rated check. Paper under peer review.', repository: 'https://github.com/alifarzadjamali/fashion-compatibility-benchmark' },
        { title: 'Recommender lab', summary: 'I delivered a personalised AI recommender to World Privilege Plus. The public lab compares three models on Retailrocket shopping events and serves the hybrid baseline through FastAPI.', repository: 'https://github.com/alifarzadjamali/wpp-recommender-lab' },
        { title: 'LLM output homogenization', summary: 'Do model answers vary less than human answers? Five models, four datasets, paired permutation tests.', repository: 'https://github.com/alifarzadjamali/LLM-output-homogenization' },
      ],
    },
    {
      label: 'Vision & robotics',
      items: [
        { title: 'Vision-guided robotic sorting', summary: 'A simulated arm picked and placed all 36 cards. Condition checks sent 18 to the wrong bin.', repository: 'https://github.com/alifarzadjamali/vision-guided-robotic-sorting' },
        { title: 'Industrial fabric defect inspection', summary: 'U-Net defect segmentation with a locked holdout, connected to a simulated conveyor reject station.', repository: 'https://github.com/alifarzadjamali/industrial-fabric-defect-inspection' },
        { title: 'Floor-plan document intelligence', summary: 'SegFormer segmentation and Tesseract OCR that turn floor plans into structured building data.', repository: 'https://github.com/alifarzadjamali/floor-plan-document-intelligence' },
        { title: 'Dual-axis solar tracker', summary: 'Python reconstruction of a published tracker: solar geometry, drive sizing, PI control and energy simulation.', repository: 'https://github.com/alifarzadjamali/dual-axis-solar-tracker' },
      ],
    },
    {
      label: 'LLM, RAG & agents',
      items: [
        { title: 'Agentic document RAG', summary: 'A PDF question-answering agent with page citations. In the second evaluation run it answered 19 of 27 answerable questions.', repository: 'https://github.com/alifarzadjamali/agentic-document-rag' },
        { title: 'Fashion GraphRAG agents', summary: 'A supervisor and worker agents over a styling knowledge graph, with graph, vector and hybrid retrieval compared.', repository: 'https://github.com/alifarzadjamali/fashion-graphrag-agents' },
        { title: 'Supplier catalogue intelligence', summary: 'Products, prices and delivery terms from spreadsheets, PDFs and scans, each value linked to its source.', repository: 'https://github.com/alifarzadjamali/supplier-catalog-intelligence' },
        { title: 'Practical VLM fine-tuning', summary: 'Five lessons on adapting Qwen2-VL to a custom image domain with QLoRA.', repository: 'https://github.com/alifarzadjamali/practical-vlm-finetuning' },
      ],
    },
  ],
  research: {
    heading: 'Multimodal recommendation & grounded explanations',
    description: 'My MPhil research focuses on multimodal recommendation and grounded AI explanations. The public fashion recommender repository shows the applied pipeline: retrieval, rule evidence, explanation generation, and support checks.',
    note: 'Full list on Google Scholar',
    items: [
      { tag: 'MPhil thesis', title: 'Evidence-constrained multimodal fashion recommendation', meta: 'University of Salford · a recommender that explains its choices and checks them against a knowledge base', tone: 'red' },
      { tag: 'Published', title: 'Experimental evaluation of the open-loop control method for a dual-axis solar tracker', meta: 'Modares Mechanical Engineering · 23(02) · 2023', tone: 'cyan', href: 'https://doi.org/10.52547/mme.23.2.127' },
      { tag: 'Under review', title: 'Fashion compatibility benchmark: frozen visual representations', meta: 'Paper under peer review', tone: 'plain' },
      { tag: 'In progress', title: 'LLM output homogenization across datasets', meta: 'Manuscript in preparation', tone: 'plain' },
    ],
  },
  record: {
    years: { value: '10+', label: 'years across engineering, data and AI' },
    members: { value: '4M+', label: 'members served by the recommendation platform I built' },
    students: { value: '80+', title: 'Deep Learning students', label: 'Taught in workshops as an Hourly Paid Academic, University of Salford' },
    degrees: { value: '3', title: 'Degrees', label: 'BSc · MSc · MPhil (pending)' },
    countries: { value: '2', title: 'Countries', label: 'Iran · UK' },
  },
  experience: [
    { title: 'Recommendation & Analytics Platform', organization: 'World Privilege Plus · 2025–2026', description: 'Built a personalised AI recommender system and analytics platform for a rewards business with over 4 million members. Used Python and FastAPI for data processing, model training and real-time predictions, with DuckDB and Parquet for analytics.' },
    { title: 'Data Analyst', organization: 'Nilper · Sep 2023–Sep 2025', description: 'Analysed sales, product and quality data and built dashboards for operational decisions.' },
    { title: 'Data Analyst', organization: 'Solico Group · Sep 2021–Mar 2023', description: 'Automated KPI reports and analysed consumer, campaign and product category data.' },
    { title: 'Mechanical Engineer', organization: 'Padideh Sanat Ouj Co. · 2019', description: 'Designed and analysed components for hydrotest and hydroforming equipment.' },
    { title: 'Mechanical Design & Simulation Intern', organization: 'SAIPA Corp. · 2014', description: 'Produced manufacturing drawings for jigs and fixtures and assisted with mechanical design and simulation.' },
  ],
  education: [
    { title: 'MPhil, Computer Science & Artificial Intelligence', organization: 'University of Salford', dates: '2025–2026 · thesis submitted, degree pending' },
    { title: 'MSc, Mechanical Engineering — Dynamics, Control & Vibrations', organization: 'Shahid Beheshti University', dates: '2016–2019' },
    { title: 'BSc, Mechanical Engineering', organization: 'Semnan University', dates: '2012–2016' },
  ],
  teaching: {
    title: 'Hourly Paid Academic — Deep Learning',
    organization: 'University of Salford',
    description: 'Run Deep Learning workshops for undergraduate and postgraduate students and supervise their work. Help them write and debug code in Python, TensorFlow and PyTorch.',
  },
  skills: [
    { label: 'Computer vision & ML', items: ['PyTorch', 'OpenCV', 'Segmentation', 'OCR', 'Transfer learning', 'Statistical evaluation'] },
    { label: 'Language & retrieval', items: ['CLIP', 'SigLIP2', 'Multimodal embeddings', 'RAG', 'Evidence grounding', 'LLM evaluation'] },
    { label: 'Software & engineering', items: ['Python', 'SQL', 'FastAPI', 'Docker', 'Streamlit', 'SolidWorks', 'CATIA', 'MATLAB'] },
  ],
  links: {
    github: 'https://github.com/alifarzadjamali',
    linkedin: 'https://www.linkedin.com/in/alifarzadjamali/',
    googleScholar: 'https://scholar.google.com/citations?user=xd6LP18AAAAJ',
    orcid: 'https://orcid.org/0009-0001-0678-4155',
    email: `mailto:${emailAddress}`,
  },
  cv: {
    href: '/Ali_Jamali_CV.pdf',
    label: 'Download CV',
    note: 'View a concise record of research, projects, experience, and teaching.',
  },
}
