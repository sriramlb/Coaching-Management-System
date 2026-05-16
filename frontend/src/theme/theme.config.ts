export type ThemeConfig = {
  projectName: string;
  displayName: string;
  domain: string;
  designTemplateId?: string;
  designTemplateName?: string;
  style: string;
  styleDescription?: string;
  colors: Record<string, string>;
  radius: string;
  density: string;
  vector: string;
  vectorFamily?: string;
  illustration?: {
    title: string;
    motifs: string[];
  };
  sidebarVariant: string;
  cardStyle: string;
  layout?: Record<string, string>;
};

export const themeConfig: ThemeConfig = {
  "projectName": "coaching-institute-management-system",
  "displayName": "Coaching Institute Management",
  "domain": "education-coaching-institute",
  "designTemplateId": "education-sidebar-ops",
  "designTemplateName": "Coaching Institute Management Sidebar Ops",
  "style": "education-major-project",
  "styleDescription": "Coaching Institute Management layout with education-vector visuals and domain-specific controls.",
  "colors": {
    "primary": "#2563eb",
    "accent": "#f59e0b",
    "background": "#f8fafc",
    "surface": "#ffffff",
    "muted": "#dbeafe",
    "text": "#111827"
  },
  "radius": "10px",
  "density": "comfortable",
  "vector": "education-vector",
  "vectorFamily": "education-coaching-institute",
  "illustration": {
    "title": "Coaching Institute Management visual",
    "motifs": [
      "Coaching Institute Learners",
      "Coaching Institute Instructors",
      "Coaching Institute Course Batches",
      "Coaching Institute Assessments"
    ]
  },
  "sidebarVariant": "sidebar-ops",
  "cardStyle": "insight-panel",
  "layout": {
    "variant": "sidebar-ops"
  }
};
