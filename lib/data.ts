import { ADDITIONAL_PROJECTS } from "./projectArchive";
// Resume-backed content. Update this file as projects and research evolve.
export const PROFILE = {
  name: "Ansuman Patra",
  firstName: "Ansuman",
  lastName: "Patra",
  email: "ansumanpatra10@gmail.com",
  github: "https://github.com/phantom-712",
  linkedin: "https://linkedin.com/in/ansuman-patra-0a1a47312",
  x: "https://x.com/AnsumanPatra702",
  resume: "/assets/Ansuman_Patra_Resume.pdf",
  university: "Indian Institute of Technology (BHU), Varanasi",
  degree: "B.Tech. in Chemical Engineering",
  batch: "2024–2028",
  headline: "AI/ML engineer & undergraduate researcher",
  availability: "Open to ML research discussions",
  bio: [
    "I'm an undergraduate at IIT (BHU), Varanasi, building intelligent systems at the intersection of computer vision, vision-language models, and applied machine learning.",
    "My work spans satellite image understanding, transformer-based image classification, and graph-based behaviour recognition. I enjoy connecting model research with reproducible training and practical inference pipelines.",
    "I'm pursuing a B.Tech. in Chemical Engineering (2024–2028). Alongside engineering and open source, I'm doing ML research and exploring LLMs, computer vision, and voice AI. I'm always open to discussing research ideas.",
  ],
} as const;

export const SKILLS = [
  "Python", "C++", "SQL", "PyTorch", "Hugging Face", "Transformers",
  "PEFT", "LoRA", "Weights & Biases", "OpenCV", "PyTorch Geometric",
  "NumPy", "Pandas", "Scikit-learn", "FastAPI", "Docker", "Kubernetes",
  "CI/CD", "Git / GitHub", "KubeEdge", "PostgreSQL", "CUDA",
] as const;

export const FEATURED_PROJECTS = [
  {
    id: "geonli",
    title: "GeoNLI",
    subtitle: "Satellite imagery, understood",
    description: "Built a unified vision-language pipeline for satellite imagery with automatic routing across visual grounding, question answering, and captioning tasks. Fine-tuned Qwen3-VL-8B with GSPO and adapted SAM-3 with LoRA, then collaborated on a self-hosted FastAPI and Docker inference stack.",
    proofPoints: [
      "Bronze Medal · ISRO problem statement, Inter IIT Tech Meet 14.0",
      "0.74 VQA accuracy on VRSBench; segmentation mIoU 0.33 → 0.61",
      "Curated 30,000+ multimodal samples for grounding, VQA, and captioning",
    ],
    tech: "Qwen3-VL-8B, SAM-3, GSPO, LoRA, PyTorch, OpenCV, FastAPI, Docker",
    tags: ["Vision-Language Models", "Geospatial AI", "Fine-tuning"],
    github: "https://github.com/phantom-712/isro_geonli",
    links: [{ label: "View Source", href: "https://github.com/phantom-712/isro_geonli" }, { label: "Technical Report", href: "https://shorturl.at/jA250" }],
    images: ["/assets/projects/geonli.svg"],
    imageAlts: ["GeoNLI conceptual architecture: satellite imagery and a query feed Qwen3-VL reasoning and SAM-3 grounding, producing answers, captions, and masks. Original explanatory diagram."],
    metric: "Bronze Medal · 0.74 VQA accuracy · 0.61 mIoU",
  },
  {
    id: "deepfake",
    title: "Deepfake Detector",
    subtitle: "Learning to see the synthetic",
    description: "Fine-tuned a ViT-Base Vision Transformer to distinguish real from AI-generated images on the CIFAKE dataset. Used image augmentation and evaluated on held-out validation data across 15 training epochs. Containerized training and inference with Docker Compose for reproducible setup.",
    proofPoints: [
      "88.1% classification accuracy on held-out validation data",
      "0.933 F1 score and 0.80 area under the ROC curve",
      "Docker Compose packages the full training and inference pipeline",
    ],
    tech: "PyTorch, ViT-Base, Albumentations, Docker Compose, CIFAKE",
    tags: ["Computer Vision", "Vision Transformers", "Classification"],
    github: "https://github.com/phantom-712/Deepfake_Detector",
    links: [{ label: "View Source", href: "https://github.com/phantom-712/Deepfake_Detector" }],
    images: ["/assets/projects/deepfake.svg"],
    imageAlts: ["Deepfake Detector conceptual pipeline: CIFAKE images are split into patches, encoded by ViT-Base, and classified as real or AI-generated. Original explanatory diagram."],
    metric: "88.1% accuracy · 0.933 F1 · 0.80 AUC",
  },
  {
    id: "mouse-behaviour",
    title: "Mouse Behaviour Analysis",
    subtitle: "From movement to meaning",
    description: "Designed a spatio-temporal GNN + LSTM to recognize 11 mouse social behaviours from CalMS21 skeletal trajectories. Each frame becomes a 14-node graph with intra- and inter-mouse edges, followed by temporal modelling. Used two-phase transfer learning and inverse-frequency weighting to address class imbalance.",
    proofPoints: [
      "90% weighted F1 across 11 behavioural classes",
      "14 graph nodes: 7 anatomical keypoints per mouse",
      "Pre-trained on 4 classes, then fine-tuned on the extended label set",
    ],
    tech: "Python, PyTorch Geometric, GCN, LSTM, NumPy, Scikit-learn, CalMS21",
    tags: ["Graph Neural Networks", "Temporal Modelling", "Behaviour"],
    github: "https://github.com/phantom-712/Dyadic_Mouse_Behaviour_Classification",
    links: [{ label: "View Source", href: "https://github.com/phantom-712/Dyadic_Mouse_Behaviour_Classification" }],
    images: ["/assets/projects/mouse.svg"],
    imageAlts: ["Mouse behaviour conceptual architecture: two seven-keypoint skeletons connect through a graph network and an LSTM to classify social behaviour. Original explanatory diagram."],
    metric: "90% weighted F1 · 14 nodes · 11 classes",
  },
] as const;

export const PROJECTS = [...FEATURED_PROJECTS, ...ADDITIONAL_PROJECTS];

export const EXPERIENCE = [
  {
    id: "inter-iit",
    organization: "Inter IIT Tech Meet 14.0",
    role: "Contingent Member",
    period: "Nov – Dec 2025",
    status: "Completed",
    logo: "/assets/experience/inter-iit.png",
    href: "https://github.com/interiit-techmeet14",
    description: "Represented IIT (BHU) in the ISRO geospatial problem statement, contributing to the GeoNLI vision-language system for satellite imagery.",
    highlight: "Bronze Medal · IIT (BHU) placed 4th overall",
    tags: ["Geospatial AI", "Vision-Language Models"],
  },
  {
    id: "plivo",
    organization: "Plivo",
    role: "AI/ML Engineer Intern",
    period: "Upcoming",
    status: "Incoming",
    logo: "/assets/experience/plivo.svg",
    href: "https://www.plivo.com/",
    description: "Joining Plivo for an upcoming internship in AI/ML engineering. Looking forward to bringing my model-building experience into an applied engineering setting.",
    highlight: "The next chapter in applied AI",
    tags: ["AI / ML", "Upcoming Internship"],
  },
] as const;

// Research activity and interests are distinct from completed project results.
export const BUILDING = [
  {
    id: "multimodal-research", status: "Researching",
    title: "Learning across modalities",
    description: "I'm doing ML research, with interests in LLMs, computer vision, and how models connect language with perception. Lately, I've been exploring voice AI in more depth. Open to discussing research interests, exchanging ideas, and finding interesting questions to work on.",
    tags: ["LLMs", "Computer Vision", "Voice AI"],
    steps: ["QUESTION", "READ", "EXPERIMENT", "DISCUSS"],
  },
  {
    id: "open-source", status: "Contributions",
    title: "Engineering in the open",
    description: "Contributed to OpenML, PyTorch Forecasting, and CNCF KubeEdge. Ranked among the top 3 of 60+ participants in the Ianvs pre-tasks for LFX 2026 Term 1 selection.",
    tags: ["Open Source", "KubeEdge / Ianvs", "ML Infrastructure"],
    steps: ["EXPLORE", "REPRODUCE", "IMPLEMENT", "REVIEW", "CONTRIBUTE"],
  },
] as const;
export type BuildingItem = (typeof BUILDING)[number];
