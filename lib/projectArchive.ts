export type ArchiveProject = {
  id: string;
  title: string;
  subtitle: string;
  category: "College" | "School";
  format: string;
  description: string;
  proofPoints: readonly string[];
  tech: string;
  tags: readonly string[];
  github: string;
  links: readonly { label: string; href: string; demo?: boolean }[];
  images: readonly string[];
  imageAlts: readonly string[];
  metric: string;
  previewNote: string;
};

// Derived from the supplied repositories and saved notebook outputs.
// Metrics are reported results, not a fresh independent model evaluation.
export const ADDITIONAL_PROJECTS: readonly ArchiveProject[] = [
  {
    id: "cstr", title: "CSTR Runaway Explorer", subtitle: "Forecasting a reactor's next moments",
    category: "College", format: "Interactive ML demo",
    description: "Modelled an exothermic continuous stirred-tank reactor with kinetic, mass, and energy balances, then used an LSTM to estimate remaining time to a thermal cutoff from recent operating history.",
    proofPoints: ["Synthetic trajectories include cooling failure, jacket loss, feed surges, and overheating.", "A 15-point history of seven operating variables feeds the LSTM.", "Browser demo runs the simulation and ONNX model locally."],
    tech: "Python, SciPy, PyTorch, LSTM, ONNX Runtime Web, JavaScript",
    tags: ["Time Series", "Predictive Maintenance", "Process Modelling"],
    github: "https://github.com/phantom-712/Predictive-Maintenance-of-Exothermic-CSTR",
    links: [{ label: "Source", href: "https://github.com/phantom-712/Predictive-Maintenance-of-Exothermic-CSTR" }, { label: "Live demo", href: "https://umid5-cstr-thermal-runaway-inference.static.hf.space/index.html", demo: true }],
    images: ["/assets/projects/cstr-analysis.png", "/assets/projects/cstr-evaluation.png"],
    imageAlts: ["Original CSTR analysis plots from the project repository", "Original CSTR trajectory evaluation plot from the project repository"],
    metric: "15-step LSTM · In-browser inference",
    previewNote: "Live demo verified. A synthetic research benchmark; not for real-reactor operation or safety decisions.",
  },
  {
    id: "legalbrief", title: "LegalBriefAI", subtitle: "From legal PDFs to connected knowledge",
    category: "College", format: "Document intelligence",
    description: "Built a legal-document intelligence prototype combining PDF ingestion, Qdrant vector retrieval, Gemini answer synthesis, temporal timelines, and semantic memory graphs in a React dashboard.",
    proofPoints: ["Chunks PDF text and enriches it with dates and entities.", "Retrieves source passages for document-grounded answers.", "Includes query, timeline, semantic graph, and memory consolidation interfaces."],
    tech: "React, Vite, FastAPI, Qdrant, Gemini, Sentence Transformers, Docker",
    tags: ["RAG", "LLMs", "Knowledge Graphs"],
    github: "https://github.com/phantom-712/LegalBrief_AI",
    links: [{ label: "Source", href: "https://github.com/phantom-712/LegalBrief_AI" }],
    images: ["/assets/projects/legalbrief.svg"], imageAlts: ["Original explanatory diagram of LegalBriefAI: PDF ingestion, vector memory, and retrieval-grounded answers"],
    metric: "Retrieval · Timeline · Semantic graph",
    previewNote: "Source available. Full operation needs a Gemini API key and Qdrant; some dashboard figures in the supplied interface are sample data.",
  },
  {
    id: "chemberta", title: "ChemBERTa Tg Predictor", subtitle: "Reading molecules as a language",
    category: "College", format: "Research notebook",
    description: "Fine-tuned ChemBERTa on SMILES strings to predict glass transition temperature. A regression head maps transformer representations to a continuous materials property, with predictions converted back to degrees Celsius.",
    proofPoints: ["7,284 cleaned SMILES–Tg pairs; an 80/20 random train/validation split.", "ChemBERTa encoder plus a small regression head, trained with AdamW.", "Saved notebook reports R² = 0.865 and MAE = 28.45 °C."],
    tech: "Python, PyTorch, Hugging Face Transformers, ChemBERTa, Scikit-learn",
    tags: ["Molecular ML", "Transformers", "Regression"],
    github: "https://github.com/phantom-712/Liquid_crystal_project",
    links: [{ label: "Notebook", href: "https://github.com/phantom-712/Liquid_crystal_project" }],
    images: ["/assets/projects/chemberta-predictions.png", "/assets/projects/chemberta-loss.png"],
    imageAlts: ["Actual versus predicted glass transition temperatures, extracted from the supplied ChemBERTa notebook", "Original ChemBERTa training and validation loss curves"],
    metric: "Reported validation R² 0.865 · MAE 28.45 °C",
    previewNote: "Original notebook outputs shown. Results come from the saved random-split experiment; no standalone web app is included.",
  },
  {
    id: "foodvision", title: "Indian FoodVision", subtitle: "Twenty dishes, one visual model",
    category: "College", format: "Computer vision notebook",
    description: "Adapted a pretrained ViT-B/16 feature extractor to recognize 20 Indian food categories. Trained a classification head on food images and built a Gradio interface for ranked predictions and inference timing.",
    proofPoints: ["20 classes, including samosa, idli, chai, and masala dosa.", "Notebook split contains 5,008 training and 1,263 test images.", "The final saved training log reports 89.51% test accuracy after 12 epochs."],
    tech: "Python, PyTorch, Torchvision, ViT-B/16, Gradio, Pandas",
    tags: ["Computer Vision", "Transfer Learning", "Image Classification"],
    github: "https://github.com/phantom-712/Indian_Food_Vision",
    links: [{ label: "Notebook", href: "https://github.com/phantom-712/Indian_Food_Vision" }],
    images: ["/assets/projects/foodvision-loss.png"], imageAlts: ["Original Indian FoodVision training and test loss and accuracy curves extracted from the notebook"],
    metric: "20 classes · Reported test accuracy 89.51%",
    previewNote: "Gradio interface is included in the notebook. Its temporary share link has expired; saved training curves are available here.",
  },
  {
    id: "mern-notes", title: "MERN Notes", subtitle: "A small, complete full-stack workflow",
    category: "College", format: "Web application",
    description: "Created a notes application with React pages for browsing, creating, editing, and deleting notes, backed by an Express API and MongoDB persistence. Added Redis-based rate limiting and corresponding UI feedback.",
    proofPoints: ["REST endpoints cover create, read, update, and delete operations.", "Mongoose models store titles, contents, and timestamps.", "Upstash Redis rate limiting is integrated into the API."],
    tech: "JavaScript, React, Node.js, Express, MongoDB, Upstash Redis, Tailwind CSS",
    tags: ["Full Stack", "REST API", "CRUD"],
    github: "https://github.com/phantom-712/Mern_Notes_App",
    links: [{ label: "Source", href: "https://github.com/phantom-712/Mern_Notes_App" }],
    images: ["/assets/projects/mern-notes.svg"], imageAlts: ["Original explanatory diagram of the MERN Notes React client, Express API, MongoDB persistence, and Redis rate limiting"],
    metric: "React · Express · MongoDB",
    previewNote: "Source available. A complete local run requires MongoDB and Upstash configuration; no hosted demo was supplied.",
  },
  {
    id: "soulmate", title: "SoulMate — Mystery Mode", subtitle: "Conversation before the reveal",
    category: "College", format: "Realtime web application",
    description: "Contributed to a Flask-based, conversation-first social app with a 12-question profile, waiting-user matching, real-time text and media messages, and profile reveals that require consent from both participants.",
    proofPoints: ["Flask-Login and Bcrypt provide authentication and password hashing.", "Socket.IO handles chat, typing indicators, and reveal events.", "Supports text, images, and recorded voice messages."],
    tech: "Python, Flask, SQLAlchemy, SQLite, Socket.IO, JavaScript, HTML/CSS",
    tags: ["Realtime", "Privacy", "WebSockets"],
    github: "https://github.com/phantom-712/MysteryMode_SoulMate",
    links: [{ label: "Source", href: "https://github.com/phantom-712/MysteryMode_SoulMate" }],
    images: ["/assets/projects/soulmate.svg"], imageAlts: ["Original explanatory diagram of SoulMate's questionnaire, anonymous conversation, and mutual-consent reveal flow"],
    metric: "Socket.IO chat · Mutual-consent reveals",
    previewNote: "Source available. The supplied implementation matches waiting users; it does not contain a trained ML compatibility model.",
  },
  {
    id: "blender", title: "Mushroom Grove", subtitle: "A first world, built in Blender",
    category: "School", format: "3D scene",
    description: "Created a stylized mushroom scene with character-like forms, foliage, materials, and a purple-lit environment. The repository includes the original Blender scene and its finished render.",
    proofPoints: ["Original .blend scene and render are included.", "Explores organic forms, scene composition, materials, and lighting."],
    tech: "Blender, 3D Modelling, Materials, Lighting, Rendering",
    tags: ["Blender", "3D Art", "Creative Work"],
    github: "https://github.com/phantom-712/Blender_project",
    links: [{ label: "Source", href: "https://github.com/phantom-712/Blender_project" }],
    images: ["/assets/projects/mushroom.png"], imageAlts: ["Original Blender render of two pink spotted mushrooms and foliage in a purple-lit scene"],
    metric: "Original Blender scene & render",
    previewNote: "View the original rendered artwork here; the editable scene is in the repository.",
  },
  {
    id: "school-arcade", title: "School Arcade", subtitle: "Four games at the command line",
    category: "School", format: "Java console application",
    description: "Co-created a Java console arcade in Class 10, bringing rock-paper-scissors, hand cricket, tic-tac-toe, and hangman into a menu-driven program.",
    proofPoints: ["Uses nested game classes, console input, and menu navigation.", "Includes computer choices, replay loops, and win/loss/draw tracking for rock-paper-scissors.", "A school collaboration with Prateek Swarup Pradhan."],
    tech: "Java, Object-Oriented Programming, Console I/O, Game Logic",
    tags: ["Java", "Games", "School Collaboration"],
    github: "https://github.com/phantom-712/arcade",
    links: [{ label: "Source", href: "https://github.com/phantom-712/arcade" }],
    images: ["/assets/projects/arcade.svg"], imageAlts: ["Original diagram listing the four games in the Java School Arcade console application"],
    metric: "4 console games · Class 10",
    previewNote: "A Java console program, rather than a browser game. Run the source with a local Java environment.",
  },
  {
    id: "cbse-library", title: "CBSE Library Manager", subtitle: "Books, catalogues, and SQL",
    category: "School", format: "Python/MySQL console application",
    description: "Worked on a team-built Python and MySQL library/bookstore project with catalogue browsing, genre search, publishing entries, and buy-or-rent workflows through a command-line interface.",
    proofPoints: ["Uses MySQL Connector to persist and retrieve book records.", "Includes a seeded book catalogue and interactive menus.", "A collaborative CBSE school project."],
    tech: "Python, MySQL, SQL, MySQL Connector, Console I/O",
    tags: ["Python", "SQL", "School Collaboration"],
    github: "https://github.com/phantom-712/cbse-project",
    links: [{ label: "Source", href: "https://github.com/phantom-712/cbse-project" }],
    images: ["/assets/projects/library.svg"], imageAlts: ["Original explanatory diagram of the CBSE Library Manager catalogue, search, and publish/buy/rent workflows"],
    metric: "Python + MySQL · Team project",
    previewNote: "A console application with a local MySQL dependency; no browser interface is included.",
  },
];
