# WALLSTORY – Smart Wall Paint Visualizer

WALLSTORY is a web-based interior visualization platform that helps users explore paint colours and preview how different shades may look in their rooms.

Users can upload room photographs, experiment with different paint colours, adjust visualization settings and download their final designs.

The project focuses on creating an interactive, responsive and user-friendly frontend experience.

## Features

### User Features
- Responsive home page and navigation.
- Explore different paint colours and colour families.
- Browse interior inspiration and design ideas.
- Explore paint products.
- Search website content.
- Save favourite colours.
- Upload room images in JPG and PNG formats.
- Apply virtual paint colours to uploaded images.
- Adjust colour opacity.
- Preview original and modified images.
- Download visualized room images.

### Admin Dashboard
- Admin login interface.
- Dashboard overview.
- Product management.
- Colour management.
- Inspiration content management.
- Sample user management.
- Illustrative analytics dashboard.
- Browser-based data persistence using LocalStorage.

## Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Development server and build tool |
| Tailwind CSS | Styling and responsive layouts |
| JavaScript | Application functionality |
| React Router DOM | Navigation and routing |
| Lucide React | Icons |
| React Icons | Additional icons |
| Motion | UI animations |
| HTML Canvas | Image visualization |

## Project Structure

```text
uidesign/
│
├── public/
├── src/
│   ├── components/
│   │   ├── admin/
│   │   ├── section1/
│   │   ├── section2/
│   │   ├── section4/
│   │   ├── footer/
│   │   └── pages/
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── docs/
│   └── PRD.md
│
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

*Note: The structure above represents the main project organization.*

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Visual Studio Code (recommended)

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project Directory

```bash
cd uidesign
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in the terminal to access the application.

## Available Commands

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates the production build |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs ESLint checks |

## Admin Access

The application includes a demonstration admin login interface.

**Demo Credentials:**

- Email: admin@wallstory.com
- Password: WallStory@123

The admin dashboard supports demonstration content management through browser LocalStorage.

## Application Routes

| Route | Description |
|---|---|
| `/` | Home page |
| `/colors` | Colour exploration |
| `/inspiration` | Interior inspiration |
| `/products` | Paint products |
| `/tips` | Tips and resources |
| `/professionals` | Professional resources |
| `/favourites` | Favourite items |
| `/visualizer` | Smart wall paint visualizer |
| `/admin/login` | Admin login |
| `/admin/dashboard` | Admin dashboard |

## Important Implementation Notes

- This project is a frontend-focused implementation developed using React.js.
- No Node.js/Express backend or MongoDB database is integrated.
- Admin authentication is demonstration-only and is not suitable for production security.
- Admin content is stored using browser LocalStorage.
- User and analytics information displayed in the dashboard is illustrative sample data.
- Uploaded room images are processed within the browser.
- Visualization results are approximate. Actual paint appearance may vary depending on lighting, wall texture and screen calibration.

## Future Enhancements

- Backend and database integration.
- Secure user authentication.
- AI-based automatic wall detection.
- Advanced wall selection tools.
- Additional textures and patterns.
- Lighting simulation.
- Cloud-based image storage.
- Real-time analytics integration.

## Project Information

**Project:** WALLSTORY – Smart Wall Paint Visualizer  
**Organization:** Unified Mentor  
**Category:** Frontend Web Development  
**Reference:** Behr Paint Visualizer

---

Developed as an interactive interior visualization solution to make wall paint selection easier and more accessible.
