import type { Project } from "@/types";

export const projectsData: Record<string, Project> = {
  mindmate: {
    id: "mindmate",
    title: "MindMate: AI-Powered Multilingual Mental Health Support System",
    badge: "GENERATIVE AI & FULL STACK",
    tagline:
      "2025–2026. A multilingual mental health support application built with React, Vite, Node.js, and Express. It combines Google Gemini 2.5 Flash, persistent chat history, safety guardrails, and text and speech emotion recognition.",
    metrics: [
      { value: "92.7%", label: "Overall accuracy for text emotion recognition" },
      { value: "93.6%", label: "Accuracy on regional-language text" },
      { value: "65%", label: "Accuracy for the XGBoost speech emotion model" }
    ],
    archDesc:
      "React and Vite client with Node.js and Express services: authenticated chat and persistent history, severity-based emotion and crisis analysis, Gemini 2.5 Flash responses, and SSE delivery to the frontend.",
    githubUrl: "https://github.com/KL1student",
    githubLabel: "GitHub Profile",
    aliases: ["mental health", "chatbot", "multilingual chat"],
    featured: true,
    challengeDetails: "The application combines authentication and persistent chat with a severity-based pipeline for emotion analysis and crisis detection, alongside streamed LLM responses.",
    archNodes: [
      { id: "input", label: "Chat Application", tech: "React + Vite", rationale: "Provides the multilingual chat interface, authentication, and persistent conversation history." },
      { id: "emotion", label: "Emotion Recognition", tech: "XLM-RoBERTa · XGBoost", rationale: "Uses XLM-RoBERTa for text emotion recognition and XGBoost for speech emotion recognition." },
      { id: "severity", label: "Severity Pipeline", tech: "Emotion · Crisis", rationale: "Processes emotion severity and crisis signals as part of the support workflow." },
      { id: "llm", label: "LLM Responses", tech: "Gemini 2.5 Flash", rationale: "Generates conversational responses with prompt engineering and safety guardrails." },
      { id: "stream", label: "Response Delivery", tech: "Server-Sent Events", rationale: "Streams responses from the Node.js and Express backend to the frontend." },
    ],
    caseStudy: {
      overview: "A multilingual mental health support application that combines conversational AI, persistent chat, and text and speech emotion recognition.",
      problem: "Provide a coherent support experience that can retain conversation context, stream responses, and account for emotional severity and potential crisis signals.",
      contribution: "Developed the frontend and backend, implemented authentication and persistent chat history, integrated Gemini 2.5 Flash with prompt and safety handling, and connected streamed responses and emotion-analysis components.",
      implementation: [
        { area: "Frontend", details: "React and Vite application for multilingual conversations and persistent chat history." },
        { area: "Backend and APIs", details: "Node.js and Express services for authentication, chat workflows, and response delivery." },
        { area: "AI integration", details: "Google Gemini 2.5 Flash with prompt engineering and safety guardrails." },
        { area: "Emotion analysis", details: "XLM-RoBERTa for text emotion recognition and XGBoost for speech emotion recognition, used in a severity-based processing flow." },
        { area: "Streaming", details: "Server-Sent Events stream generated responses from the backend to the frontend." }
      ],
      features: ["Authentication", "Persistent chat history", "Multilingual conversations", "Streamed responses", "Text and speech emotion recognition", "Severity-based emotion and crisis processing"],
      constraints: [
        "Malayalam speech data was limited, so we collected audio samples from volunteers.",
        "Gemini API usage limits shaped how we handled requests."
      ],
      techStack: [
        { category: "Frontend", tools: ["React", "Vite"] },
        { category: "Backend", tools: ["Node.js", "Express.js", "REST APIs"] },
        { category: "AI and ML", tools: ["Google Gemini 2.5 Flash", "XLM-RoBERTa", "XGBoost"] },
        { category: "Integration", tools: ["Server-Sent Events", "Prompt engineering", "Safety guardrails"] }
      ]
    },
  },
  infosys: {
    id: "infosys",
    title: "Infosys Springboard: Oil Spill Detection",
    badge: "INFOSYS SPRINGBOARD · DEEP LEARNING · REMOTE SENSING",
    tagline:
      "An interactive Streamlit application for analyzing SAR satellite and aerial images with an oil-spill segmentation model. Upload an image, tune detection and overlay thresholds, and compare the original image, predicted probability mask, and colorized spill overlay alongside a severity estimate.",
    metrics: [
      { value: "71%", label: "IoU on the test set" },
      { value: "83%", label: "Dice score on the test set" },
      { value: "Focal Dice + TTA", label: "Class-imbalance loss and flip/rotation prediction averaging" }
    ],
    archDesc:
      "Enhanced U-Net segmentation workflow: OpenCV and PIL preprocessing resizes SAR imagery to 320×320, normalizes inputs, processes binary masks, and applies augmentation. Focal Dice Loss addresses class imbalance; flip and rotation TTA predictions are fused before evaluation and interactive Streamlit visualization.",
    githubUrl:
      "https://github.com/springboardmentor112r-Agri/Oil_Spill_Detection-/tree/AI_OSD-Shivanandh_V",
    githubLabel: "Infosys Branch Repo",
    aliases: ["oil", "spill", "sar", "satellite"],
    featured: false,
    challengeDetails: "Severe class imbalance and small oil-spill regions motivated the use of Focal Dice Loss. Test Time Augmentation fuses predictions from flipped and rotated inputs to improve inference robustness.",
    archNodes: [
      { id: "preprocess", label: "Image Preprocessing", tech: "OpenCV · PIL · 320×320", rationale: "Resizes and normalizes imagery, processes binary masks, and applies data augmentation." },
      { id: "unet", label: "Semantic Segmentation", tech: "Enhanced U-Net · PyTorch", rationale: "Segments oil-spill regions in SAR satellite imagery at the pixel level." },
      { id: "loss", label: "Imbalance Handling", tech: "Focal Dice Loss", rationale: "Addresses severe class imbalance and improves learning on small spill regions." },
      { id: "tta", label: "Prediction Fusion", tech: "Flip · Rotation TTA", rationale: "Combines predictions from transformed inputs to improve inference robustness." },
      { id: "evaluation", label: "Model Evaluation", tech: "IoU · Dice · Precision · Recall", rationale: "Evaluates segmentation performance using overlap and classification metrics." },
      { id: "deployment", label: "Interactive Inference", tech: "Streamlit", rationale: "Provides SAR image inference and visualization through a web interface." },
    ],
    caseStudy: {
      overview: "An AI-based semantic segmentation system that detects and segments oil-spill regions in SAR satellite imagery, with interactive image inference and visualization.",
      problem: "Oil spill regions can be small relative to the full satellite image, creating severe foreground/background class imbalance and making pixel-level segmentation challenging.",
      contribution: "Developed an enhanced U-Net segmentation model, implemented Focal Dice Loss and image preprocessing/augmentation, applied flip and rotation Test Time Augmentation with prediction fusion, and deployed interactive inference with Streamlit.",
      implementation: [
        { area: "Input", details: "SAR satellite imagery is resized to 320×320 and normalized; binary masks are processed for segmentation." },
        { area: "Preprocessing", details: "OpenCV and PIL support resizing, normalization, mask processing, and data augmentation." },
        { area: "Model", details: "Enhanced U-Net in PyTorch produces pixel-level oil-spill segmentation masks." },
        { area: "Loss", details: "Focal Dice Loss addresses class imbalance and improves learning on small spill regions." },
        { area: "Inference", details: "Flip and rotation Test Time Augmentation predictions are fused to improve robustness." },
        { area: "Deployment", details: "Streamlit provides interactive SAR image inference and visualization." }
      ],
      features: ["320×320 image preprocessing", "Binary mask processing", "Data augmentation", "Focal Dice Loss", "Flip and rotation TTA with prediction fusion", "Interactive Streamlit inference and visualization"],
      constraints: [
        "Heavy class imbalance and small spill regions made training difficult. Focal Dice Loss helped, and the final model reached 71% IoU against our 75% target."
      ],
      techStack: [
        { category: "Modeling", tools: ["Python", "PyTorch", "Enhanced U-Net", "Focal Dice Loss"] },
        { category: "Image processing", tools: ["OpenCV", "PIL", "Data augmentation", "Test Time Augmentation"] },
        { category: "Deployment and evaluation", tools: ["Streamlit", "IoU", "Dice Coefficient", "Precision", "Recall"] }
      ]
    },
  },
  coinvision: {
    id: "coinvision",
    title: "CoinVision: Indian Coin Recognition System",
    badge: "COMPUTER VISION & DEEP LEARNING",
    tagline:
      "2025. An Indian coin recognition application built with Python, TensorFlow, Keras, OpenCV, and Tkinter. The image-processing workflow prepares coin images for CNN classification and presents predictions in a desktop interface.",
    metrics: [
      { value: "95.44%", label: "Test accuracy for Indian coin detection and classification" },
      { value: "1,500+", label: "Coin images in the dataset" },
      { value: "TensorFlow · Keras", label: "CNN development and model integration" }
    ],
    archDesc:
      "Python image-processing pipeline using OpenCV, integrated with a TensorFlow/Keras convolutional neural network and a Tkinter graphical interface for Indian coin classification.",
    githubUrl: "https://github.com/KL1student/Coinvision-",
    githubLabel: "GitHub Repository",
    aliases: ["coin", "coins", "indian coin"],
    featured: false,
    challengeDetails: "The work focused on improving image preprocessing and augmentation, developing and tuning a CNN, then integrating the trained model with the preprocessing workflow and desktop interface.",
    archNodes: [
      { id: "preprocess", label: "Image Preparation", tech: "Python · OpenCV", rationale: "Prepares coin images and applies augmentation to improve input quality and generalization." },
      { id: "cnn", label: "Coin Classifier", tech: "TensorFlow · Keras", rationale: "A convolutional neural network classifies Indian coin images." },
      { id: "integration", label: "Model Integration", tech: "Preprocessing Pipeline", rationale: "Connects the trained model to the image preprocessing workflow." },
      { id: "interface", label: "Desktop Interface", tech: "Tkinter", rationale: "Provides a graphical interface for automated coin classification." },
    ],
    caseStudy: {
      overview: "An Indian coin recognition application that prepares coin images for CNN classification and presents predictions in a Tkinter desktop interface.",
      problem: "Coin images need consistent preprocessing and augmentation so the classifier can learn robust visual patterns across the dataset.",
      contribution: "Developed and optimized image preprocessing and augmentation pipelines, contributed to CNN development and tuning, integrated the trained model with the preprocessing workflow, and connected it to the Tkinter interface.",
      implementation: [
        { area: "Image processing", details: "Python and OpenCV preprocessing and augmentation improve image input quality and model generalization." },
        { area: "Model", details: "A convolutional neural network developed and tuned with TensorFlow and Keras classifies Indian coin images." },
        { area: "Integration", details: "The trained classifier is integrated with the image preprocessing workflow." },
        { area: "Interface", details: "Tkinter provides a desktop UI for image-based coin classification." }
      ],
      features: ["Coin image preprocessing", "Data augmentation", "CNN-based coin classification", "Tkinter desktop interface"],
      constraints: [
        "The model sometimes confuses ₹2 and ₹5 coins."
      ],
      techStack: [
        { category: "Modeling", tools: ["Python", "TensorFlow", "Keras", "CNN"] },
        { category: "Image processing", tools: ["OpenCV", "Preprocessing", "Data augmentation"] },
        { category: "Application", tools: ["Tkinter"] }
      ]
    },
  },
  inventory: {
    id: "inventory",
    title: "Inventory Management System",
    badge: "FULL STACK WEB APPLICATION",
    tagline:
      "2023–2024. A full-stack inventory management web application built with PHP and MySQL to manage products, categories, stock levels, and inventory transactions through CRUD workflows.",
    metrics: [
      { value: "PHP", label: "Server-side form and application logic" },
      { value: "MySQL", label: "Relational storage for inventory data" },
      { value: "CRUD", label: "Product, category, stock, and transaction workflows" }
    ],
    archDesc:
      "PHP application logic processes form input and database queries against MySQL schemas for inventory records and stock updates, with a responsive HTML, CSS, and JavaScript interface.",
    githubUrl: "https://github.com/KL1student/InventoryManagement",
    githubLabel: "GitHub Repository",
    aliases: ["inventory", "stock", "products"],
    featured: false,
    challengeDetails: "The database schema organizes items, categories, and stock updates to support consistent inventory records across application workflows.",
    archNodes: [
      { id: "interface", label: "Responsive Interface", tech: "HTML · CSS · JavaScript", rationale: "Provides navigation, dynamic form inputs, and inventory record displays." },
      { id: "server", label: "Application Logic", tech: "PHP", rationale: "Processes user input and forms, runs database queries, and implements CRUD operations." },
      { id: "schema", label: "Inventory Database", tech: "MySQL", rationale: "Relational tables manage items, categories, and stock updates." },
      { id: "versioning", label: "Source Control", tech: "Git", rationale: "Tracks changes and maintains an organized project repository." },
    ],
    caseStudy: {
      overview: "A full-stack inventory management web application for tracking products, categories, stock levels, and inventory transactions.",
      problem: "Inventory data needs to be organized and updated consistently as product details and stock quantities change.",
      contribution: "Developed the application with PHP and MySQL, implemented server-side form processing and CRUD workflows, designed relational data structures for inventory records, and built the responsive interface.",
      implementation: [
        { area: "Frontend", details: "HTML, CSS, and JavaScript provide navigation, dynamic form inputs, and inventory record displays." },
        { area: "Backend", details: "PHP processes user input and forms, executes database queries, and implements create, read, update, and delete operations." },
        { area: "Database", details: "MySQL relational schemas manage items, categories, and stock updates." },
        { area: "Development workflow", details: "Git tracks source changes and keeps the project organized." }
      ],
      features: ["Product management", "Category management", "Stock level tracking", "Inventory transaction management", "Responsive inventory records"],
      constraints: [
        "As this was my first database project, I kept the schema simple: items, categories, and stock changes."
      ],
      techStack: [
        { category: "Frontend", tools: ["HTML5", "CSS3", "JavaScript"] },
        { category: "Backend and database", tools: ["PHP", "MySQL", "CRUD operations"] },
        { category: "Tools", tools: ["Git"] }
      ]
    },
  },
};
