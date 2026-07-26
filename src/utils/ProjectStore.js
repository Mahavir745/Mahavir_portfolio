/**
 * ============================================================
 * ProjectStore.js — Data Layer (localStorage)
 * ============================================================
 *
 * This file handles ALL project data — reading, writing,
 * adding, editing, deleting, and toggling "featured".
 *
 * ── Phase 2 upgrade path ────────────────────────────────────
 * When you're ready to move to a real backend, you only need
 * to change THIS file. Every function here that reads/writes
 * localStorage will be replaced with a fetch() call to your
 * Node.js API. The rest of the app stays exactly the same.
 * ────────────────────────────────────────────────────────────
 *
 * Storage key: "mkm_projects" in localStorage
 */

// ── Storage key (change if you want a different key name) ───
const STORAGE_KEY = "mkm_projects";

const DEFAULT_PROJECTS = [
  {
    id: 1,
    name: "Quotation",
    tech: "AI",
    techColor: "#61DAFB",
    tags: ["AI", "Invoice", "Generator"],
    description: "A user-friendly application to easily create and download professional invoices and quotations.",
    liveUrl: "https://wftinvoice.onrender.com/",
    codeUrl: "https://github.com/Mahavir745/Quotation.git",
    thumbnail: null,
    featured: true,
    year: 2026,
  },
  // {
  //   id: 2, // Koi bhi unique id
  //   name: "Mera Mobile App",
  //   tech: "Mobile", // Yaha dhyan rakhna ki "Mobile" likha ho
  //   techColor: "#3b82f6",
  //   tags: ["React Native", "Firebase", "App"],
  //   description: "Ye ek mobile app ka demo hai jiske flow screenshots yaha attached hain.",
  //   liveUrl: "", // Mobile mein iski zarurat nahi padegi
  //   codeUrl: "https://github.com/Mahavir745/my-app",
  //   thumbnail: null,
  //   featured: true,
  //   year: 2026,
    
  //   // Yaha ek naya 'snapshots' naam ka array banana hai
  //   snapshots: [
  //     "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=500", 
  //     "https://images.unsplash.com/photo-1526498460520-4c246339dccb?w=500", 
  //     "https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?w=500" 
  //   ]
  // }

];

let currentProjects = [...DEFAULT_PROJECTS];

/**
 * Load all projects from memory.
 */
export function loadProjects() {
  return currentProjects;
}

/**
 * Add a brand-new project.
 * Returns the updated full array.
 */
export function addProject(newProjectData) {
  const project = {
    ...newProjectData,
    id: Date.now(),         // simple unique ID using timestamp
    featured: false,
    year: new Date().getFullYear(),
  };

  currentProjects = [...currentProjects, project];
  return currentProjects;
}

/**
 * Edit an existing project by ID.
 * Returns the updated full array.
 */
export function editProject(id, updatedFields) {
  currentProjects = currentProjects.map(p => p.id === id ? { ...p, ...updatedFields } : p);
  return currentProjects;
}

/**
 * Delete a project by ID.
 * Returns the updated full array.
 */
export function deleteProject(id) {
  currentProjects = currentProjects.filter(p => p.id !== id);
  return currentProjects;
}

/**
 * Toggle the "featured" flag on a project.
 * Returns the updated full array.
 */
export function toggleFeatured(id) {
  currentProjects = currentProjects.map(p =>
    p.id === id ? { ...p, featured: !p.featured } : p
  );
  return currentProjects;
}

/**
 * Reset everything back to the default projects.
 * Useful during development.
 */
export function resetToDefaults() {
  currentProjects = [...DEFAULT_PROJECTS];
  return currentProjects;
}
