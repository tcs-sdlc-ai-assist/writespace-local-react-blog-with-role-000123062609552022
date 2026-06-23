# WriteSpace — Local React Blog with Role-Based Access

A single-page blog application with role-based content and user management, built with Vite + React 18 + Tailwind CSS. All data stored in localStorage, no backend.

## Tech Stack

| Layer       | Technology                |
| ----------- | ------------------------- |
| Build       | [Vite](https://vitejs.dev/) |
| UI          | [React 18](https://react.dev/) |
| Styling     | [Tailwind CSS](https://tailwindcss.com/) |
| Routing     | [React Router v6](https://reactrouter.com/) |
| Persistence | `localStorage`            |
| Hosting     | [Vercel](https://vercel.com/) |

## Getting Started

```bash
npm install
npm run dev
```

The development server opens at **http://localhost:5173**.

## Build

```bash
npm run build
```

Production assets are output to the `dist/` directory.

## Deploy

The project is configured for **Vercel**. A `vercel.json` is included to handle SPA client-side routing (all paths rewrite to `index.html`).

```bash
# Install the Vercel CLI if you haven't already
npm i -g vercel

# Deploy
vercel
```

## Demo Credentials

| Role  | Username | Password    |
| ----- | -------- | ----------- |
| Admin | `admin`  | `adminpass` |

Regular user accounts can be created through the in-app registration page.

## Project Structure

```
code/
├── index.html              # HTML entry point
├── package.json            # Dependencies & scripts
├── vite.config.js          # Vite configuration
├── tailwind.config.js      # Tailwind CSS configuration
├── postcss.config.js       # PostCSS plugins
├── vercel.json             # Vercel SPA rewrite rules
├── .gitignore
└── src/
    ├── main.jsx            # Application entry point
    ├── App.jsx             # Root component & routing
    ├── index.css           # Tailwind directives
    ├── components/
    │   ├── Avatar.jsx      # Role-based avatar display
    │   ├── BlogCard.jsx    # Blog post preview card
    │   ├── Navbar.jsx      # Authenticated navigation bar
    │   ├── ProtectedRoute.jsx # Route guard (auth & role)
    │   ├── PublicNavbar.jsx # Public navigation bar
    │   ├── StatCard.jsx    # Dashboard statistic tile
    │   └── UserRow.jsx     # User management table row
    ├── pages/
    │   ├── AdminDashboard.jsx  # Admin stats overview
    │   ├── Home.jsx            # Blog listing (authenticated)
    │   ├── LandingPage.jsx     # Public landing page
    │   ├── LoginPage.jsx       # Login form
    │   ├── ReadBlog.jsx        # Single post view
    │   ├── RegisterPage.jsx    # Registration form
    │   ├── UserManagement.jsx  # Admin user management
    │   └── WriteBlog.jsx       # Create / edit post form
    └── utils/
        ├── auth.js         # Authentication & session helpers
        └── storage.js      # localStorage CRUD operations
```

## Features

- **Public landing page** — introduces the platform with a call-to-action to register or log in.
- **Login & registration** — self-service account creation with client-side validation; hard-coded admin account for demo purposes.
- **Blog CRUD** — authenticated users can create, read, edit, and delete their own posts.
- **Ownership enforcement** — users may only edit or delete posts they authored; admins can manage any post.
- **Admin dashboard** — at-a-glance statistics for total posts, users, and recent activity.
- **User management** — admins can view all registered users and remove accounts.
- **Role-based access control** — route guards and UI controls adapt based on the current user's role (`admin` or `user`).
- **Responsive design** — Tailwind CSS utility classes ensure the UI works across desktop and mobile viewports.
- **Client-side persistence** — all data (posts, users, sessions) is stored in `localStorage`; no backend or network requests required.

## Scripts

| Command           | Description                        |
| ----------------- | ---------------------------------- |
| `npm run dev`     | Start the Vite development server  |
| `npm run build`   | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |

## License

This project is private and proprietary.
