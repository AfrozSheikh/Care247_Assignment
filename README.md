#care247 Customer Search Application  


About my implementation (personal notes)
I built this application using a configuration-first approach because I wanted the UI to be data-driven and easily extensible. Practically, I implemented:

A ConfigForm that reads src/config/searchConfig.ts and renders inputs dynamically.

resultsConfig that defines table columns and renderer functions (so adding a new column is config-only).

Helper utilities utils/formatters.ts for getPrimaryPhone, getPrimaryEmail, and formatDate.

Basic pagination using JSON-Server _page and _limit.

Decisions & trade-offs: I used client-side DOB range filtering (instead of custom JSON-Server middleware) to keep the demo deployable quickly. Search uses _like for substring matching — I normalized user input in the frontend to reduce case-sensitivity issues.

## 📌 Overview

This project implements a **configuration-driven customer search application**, where both the **search form** and **results table** are dynamically generated from configuration files — not hardcoded UI components.

The core philosophy is **“Configuration over Code”**, meaning that adding or modifying functionality (like new search fields or result columns) can be done simply by updating configuration objects — **no new code changes required**.

---

## ⚙️ Core Idea — Configuration over Code

Instead of hardcoding input fields or table columns, everything is defined in configuration files:

```ts
// Example: src/config/searchConfig.ts
export const searchConfig = {
  fields: {
    firstName: {
      key: 'firstName',
      uiType: 'input',
      label: 'First Name',
      type: 'text',
      queryParam: 'firstName_like',
      renderOrder: 1,
      placeholder: 'Enter first name',
    },
  },
};
This enables:

Consistent structure across all forms

Centralized control over UI and behavior

Faster iteration and easier maintainability

🏗️ Project Architecture
customer-search-app/
├── public/
├── src/
│   ├── components/
│   │   ├── forms/          → Dynamic form & field components
│   │   ├── search/         → Search page, results & customer card
│   │   ├── layout/         → Reusable layout (loading spinner, etc.)
│   │   └── ui/             → Generic UI elements
│   ├── config/             → Configuration-driven definitions
│   │   ├── searchConfig.ts
│   │   └── resultsConfig.ts
│   ├── types/              → TypeScript interfaces for config
│   ├── services/           → API handling (json-server)
│   ├── hooks/              → Custom hook for data fetching
│   ├── utils/              → Helper formatters
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── db.json                 → Mock customer dataset (json-server)
├── package.json
└── README.md


🧩 Layered Design
1. Configuration Layer
Defines what to show and how to behave — fields, labels, placeholders, query parameters, and render order.

searchConfig.ts — defines search filters

resultsConfig.ts — defines table columns

2. Types Layer
Defines the structure and ensures type safety for configuration and data models (FieldConfig, SearchConfig, Customer).

3. Components Layer
Renders UI dynamically based on config:

FormField — renders the right input type from config

ConfigForm — loops through config fields to build the full form

SearchResults — renders the results table dynamically

4. Services & Hooks
api.ts — handles json-server requests

useCustomers.ts — manages state, loading, and filtering logic

🔄 Data Flow
Configuration → Components → User Interaction → State Update → API Call
     ↓              ↓              ↓               ↓            ↓
 searchConfig → ConfigForm → User inputs → handleChange → useCustomers()
🧠 Key Design Patterns
Pattern	Description
Strategy Pattern	Each uiType (input, select, date) defines a separate rendering strategy
Factory Pattern	ConfigForm acts as a field factory — creates components dynamically
Observer Pattern	Generic onChange handlers propagate data upwards
Separation of Concerns	Config = what to show, Components = how to show, Services = data handling

🧱 Adding a New Field (Example)
To add a new search field:

// src/config/searchConfig.ts
export const searchConfig = {
  fields: {
    ...existingFields,
    middleName: {
      key: 'middleName',
      uiType: 'input',
      label: 'Middle Name',
      type: 'text',
      queryParam: 'middleName_like',
      renderOrder: 2,
      placeholder: 'Enter middle name',
    },
  },
};
✅ Done!
No additional component or logic changes required — the app automatically renders the new field and integrates it into the search flow.

💻 How to Run
Install dependencies
npm install
Run the mock backend (JSON Server)
npx json-server --watch db.json --port 5000
Run the frontend
npm run dev
Open in browser
http://localhost:5173
🧰 Tech Stack
Layer	           Technology
Frontend    React + TypeScript + Vite
Styling	         TailwindCSS
State Mgmt    	React Hooks
Backend Mock	JSON Server
Design Pattern	Configuration-driven architecture