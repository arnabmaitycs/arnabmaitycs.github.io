/**
 * All of the site's content lives here. Edit this file to update the page;
 * the components only handle layout.
 */

export const profile = {
  name: "Arnab Maity",
  title: "research engineer",
  location: "Howrah, West Bengal",
  email: "arnabmaity.cs@gmail.com",
  github: "https://github.com/arnabmaitycs",
  githubHandle: "arnabmaitycs",
  linkedin: "https://www.linkedin.com/in/arnabmaity6781",
  arxiv: "https://arxiv.org/abs/2511.08119",
  cv: "/Arnab_Maity_CV.pdf",
  photo: "/arnab.webp",
  thesis: "I build systems that recognise people and verify media.",
  intro:
    "My research is in latent fingerprint identification, published at CVIP 2025. At Faceoff Technologies I work on synthetic-media verification and fraud detection, and on the Django and Docker infrastructure that serves those models.",
  bio: [
    "I’m an undergraduate in Computer Science at Ramakrishna Mission Vidyamandira, Belur Math, with a minor in Mathematics and Statistics.",
    "In the summer of 2025 I was a research fellow at IIIT Dharwad on the Science Academies’ fellowship programme. There I designed LatentPrintFormer, a model for matching partial fingerprints lifted from surfaces, with Dr. Pavan Kumar C and Prof. Raghavendra Ramachandra of NTNU, Norway.",
    "Since April 2025 I’ve worked at Faceoff Technologies in New Delhi, on multimodal fraud detection and on checking whether video has been manipulated. I care most about data privacy and about how machine-learning systems fail under adversarial input.",
  ],
  interests: "Computer vision, biometrics, pattern recognition, adversarial ML",
};

/** The strip along the bottom of the hero. */
export const facts = [
  { label: "Now", value: "Senior Research Engineer, Faceoff Technologies" },
  { label: "Paper", value: "LatentPrintFormer, CVIP 2025" },
  { label: "Fellowship", value: "IASc–INSA–NASI SRFP, IIIT Dharwad" },
  { label: "Studying", value: "B.Sc. Computer Science, RKM Vidyamandira" },
];

export const publication = {
  venueShort: "CVIP 2025",
  venueLong: "10th IAPR International Conference on Computer Vision and Image Processing",
  title:
    "LatentPrintFormer: A Hybrid CNN–Transformer with Spatial Attention for Latent Fingerprint Identification",
  self: "Arnab Maity",
  coauthors: "Manasa, Pavan Kumar C, and Raghavendra Ramachandra",
  where: "IIT Ropar, India, December 2025",
  status: "Accepted",
  links: [
    { label: "arXiv:2511.08119", href: "https://arxiv.org/abs/2511.08119" },
    { label: "DOI", href: "https://doi.org/10.48550/arXiv.2511.08119" },
    { label: "Code", href: "https://github.com/arnabmaitycs/latent_fingerprint" },
  ],
  method: [
    { step: "Enhance", text: "An orientation field of the ridge flow steers Gabor filters that clean up the noisy latent print." },
    { step: "Encode", text: "Two branches read the print: EfficientNet-B0 with spatial attention for fine ridge detail, and a Swin-Tiny transformer for the overall ridge pattern." },
    { step: "Match", text: "The combined embedding is compared with every enrolled print in the gallery by cosine similarity." },
    { step: "Evaluate", text: "Results are reported as Rank-N identification accuracy, ROC curves and equal error rate." },
  ],
  summary:
    "Latent prints lifted from crime scenes are partial, smudged and buried in background noise, which makes matching them against clean rolled or slap prints difficult. LatentPrintFormer enhances each probe with orientation-guided Gabor filtering, then combines an EfficientNet-B0 branch with spatial attention, for local ridge detail, and a Swin-Tiny transformer, for the global ridge flow. Probes are matched against an enrolled gallery by cosine similarity and evaluated on Rank-N accuracy, ROC and equal error rate.",
};

export type Role = {
  when: string;
  title: string;
  org: string;
  note?: string;
  points: string[];
};

export const roles: Role[] = [
  {
    when: "Apr 2025 – Present",
    title: "Senior Research Engineer",
    org: "Faceoff Technologies Private Limited, New Delhi",
    points: [
      "Developed and deployed a scalable multimodal ML model for synthetic fraud prevention and detection.",
      "Built the Django REST API that serves the model for deployment and integration.",
      "Maintain and monitor the ML pipelines, containerised with Docker.",
      "Research and engineering on synthetic-media verification, forensic signal analysis and biometric consent tooling such as face anonymisation.",
    ],
  },
  {
    when: "May – Jul 2025",
    title: "Summer Research Fellow",
    org: "Indian Institute of Information Technology Dharwad, Karnataka",
    note: "Science Academies’ Summer Research Fellowship Programme, supported by the Indian Academy of Sciences, Indian National Science Academy and The National Academy of Sciences, India.",
    points: [
      "Designed and implemented LatentPrintFormer under the guidance of Dr. Pavan Kumar C (IIIT Dharwad) and Prof. Raghavendra Ramachandra (NTNU, Norway).",
      "Wrote the resulting paper, accepted at CVIP 2025.",
    ],
  },
];

export type Project = {
  name: string;
  year: string;
  subtitle?: string;
  description: string;
  stack: string[];
  repo: string;
  /** Which illustration the project card shows. */
  visual: "registry" | "fingerprint" | "energy" | "omr";
};

const gh = (repo: string) => `https://github.com/arnabmaitycs/${repo}`;

export const projects: Project[] = [
  {
    name: "ABHIJÑĀNA",
    year: "2026",
    subtitle: "अभिज्ञान, “recognition of the known”",
    description:
      "A registry and verification system for flagged synthetic media. It is deliberately not a deepfake detector: once a competent authority declares a video fake, the system fingerprints it and recognises that footage wherever it reappears, whether trimmed, re-encoded or spliced into a longer video, and reports the exact time range where it occurs. Every action is signed and written to a hash-chained audit ledger.",
    stack: ["Python", "FastAPI", "FFmpeg", "pHash", "Chromaprint", "FAISS", "Node.js", "Express", "SQLite", "React", "ed25519"],
    repo: gh("ABHIJNANA"),
    visual: "registry",
  },
  {
    name: "Latent Fingerprint Recognition",
    year: "2025",
    description:
      "The research code behind LatentPrintFormer: context-aware enhancement of latent prints, training of the hybrid EfficientNet and Swin Transformer model on rolled and slap prints, and an evaluation harness reporting Rank-K accuracy, ROC AUC and EER.",
    stack: ["PyTorch", "timm", "EfficientNet-B0", "Swin Transformer", "Gabor filtering"],
    repo: gh("latent_fingerprint"),
    visual: "fingerprint",
  },
  {
    name: "Smart Energy Audit",
    year: "2026",
    description:
      "Dual-tier IoT energy auditing that runs entirely on local hardware. An Arduino Uno reads a PZEM-004T meter and sends checksummed frames across a level shifter to an ESP32 gateway, which publishes over MQTT. A Python ingester writes readings to InfluxDB and an audit log to SQLite, with provisioned Grafana dashboards on top. Includes a hardware simulator for testing without the meter.",
    stack: ["C++ (Arduino, ESP32)", "Python", "MQTT", "InfluxDB", "SQLite", "Grafana", "Docker"],
    repo: gh("smart-energy-audit"),
    visual: "energy",
  },
  {
    name: "OMR Mark",
    year: "2026",
    description:
      "A web application for grading OMR answer sheets. Examiners set up exams and answer keys, upload scanned sheets, review each scan and see results on a dashboard, with a lab workbench for testing recognition.",
    stack: ["Next.js", "TypeScript", "React", "Tailwind CSS", "Recharts", "Docker"],
    repo: gh("omr_mark"),
    visual: "omr",
  },
];

export const skills = [
  { label: "Languages", value: "Python, C, Java" },
  { label: "Machine learning", value: "PyTorch, TensorFlow, scikit-learn, OpenCV" },
  { label: "Data", value: "Pandas, NumPy, Matplotlib, Seaborn" },
  { label: "Web & backend", value: "Django, REST APIs, WebSockets, HTML, CSS, JavaScript" },
  { label: "Infrastructure", value: "Docker, Google Cloud Platform, Linux, Git" },
  { label: "Research interests", value: "Computer vision, pattern recognition, deep learning, biometrics" },
];

export type Entry = { when: string; title: string; detail: string; aside?: string };

export const education: Entry[] = [
  {
    when: "2023 – 2027",
    title: "B.Sc. (Hons.) in Computer Science",
    detail: "Ramakrishna Mission Vidyamandira, Belur Math, Howrah. Minor in Mathematics and Statistics.",
    aside: "Expected 2027",
  },
  { when: "2021 – 2023", title: "Higher Secondary (WBCHSE)", detail: "Deulgram Mankur Bakshi High School", aside: "84.6%" },
  { when: "2021", title: "Secondary (WBBSE)", detail: "Deulgram Mankur Bakshi High School", aside: "81.57%" },
];

export const activities: Entry[] = [
  { when: "Vidyarthi Samsad", title: "Member, Seminar Committee", detail: "Ramakrishna Mission Vidyamandira" },
];

export const nav = [
  { id: "about", label: "About" },
  { id: "research", label: "Research" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];
