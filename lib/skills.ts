export const TECH_ICONS: Record<string, string> = {
  Python: "python", "C++": "cplusplus", Java: "java", JavaScript: "javascript",
  PyTorch: "pytorch", NumPy: "numpy", Pandas: "pandas", "Scikit-learn": "scikitlearn",
  OpenCV: "opencv", FastAPI: "fastapi", Docker: "docker", Kubernetes: "kubernetes",
  "Git / GitHub": "git", PostgreSQL: "postgresql", React: "react", "Node.js": "nodejs",
  MongoDB: "mongodb", Blender: "blender",
};

export const SKILL_GROUPS = {
  Languages: ["Python", "C++", "JavaScript", "Java", "SQL"],
  "ML & Vision": ["PyTorch", "Hugging Face", "Transformers", "PEFT", "LoRA", "Weights & Biases", "OpenCV", "PyTorch Geometric", "NumPy", "Pandas", "Scikit-learn", "CUDA"],
  Engineering: ["FastAPI", "Docker", "Kubernetes", "CI/CD", "Git / GitHub", "KubeEdge", "PostgreSQL", "React", "Node.js", "MongoDB", "Blender"],
} as const;

// Interests being explored for forthcoming work, not completed project claims.
export const VOICE_SKILLS = [
  { short: "STT", name: "Speech-to-text", detail: "Turning speech into text for language systems." },
  { short: "TTS", name: "Text-to-speech", detail: "Generating natural speech from model responses." },
  { short: "VAD", name: "Voice activity detection", detail: "Identifying speech and silence in an audio stream." },
  { short: "LIVE", name: "Streaming audio", detail: "Exploring low-latency, incremental speech pipelines." },
  { short: "TURN", name: "Turn-taking", detail: "Exploring endpointing and interruption handling." },
  { short: "EVAL", name: "Speech evaluation", detail: "Thinking about recognition quality and response latency." },
] as const;
