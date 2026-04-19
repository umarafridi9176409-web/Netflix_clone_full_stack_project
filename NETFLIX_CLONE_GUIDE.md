# 🎬 Netflix Clone - Production-Level Full-Stack Application

A professional, fully-featured Netflix clone with modern UI, scalable backend, and advanced features like JWT authentication, watch history tracking, favorites, and TMDB integration.

## 📋 Table of Contents
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Setup Instructions](#setup-instructions)
- [Environment Variables](#environment-variables)
- [Database Setup](#database-setup)
- [API Documentation](#api-documentation)
- [Frontend Features](#frontend-features)
- [Deployment](#deployment)

---

## ✨ Features

### 🔐 Authentication & Security
- JWT-based authentication with access + refresh tokens
- Password hashing with bcrypt
- Role-based access control (User/Admin)
- Secure token refresh mechanism
- Protected API endpoints

### 🎬 Content Management
- Dynamic movie browsing with filtering
- Trending, Top-Rated, New Releases sections
- Featured/Hero carousel with autoplay
- Advanced search with multiple filters (category, year, rating)
- Similar movie recommendations
- Category-based browsing
- Admin dashboard for content management

### ❤️ User Features
- Add/Remove movies to/from favorites
- Watch history tracking with resume capability
- Continue watching section
- User profile management
- Watch progress tracking with duration
- Personalized recommendations

### 🎨 UI/UX
- Netflix-inspired dark modern design
- Fully responsive (mobile, tablet, desktop)
- Smooth animations with Framer Motion
- Hover effects and interactive elements
- Skeleton loading screens
- Dynamic gradients and overlays
- Sticky navbar with blur effect
- Horizontal scrollable carousels

### 📡 API Features
- RESTful architecture
- Pagination and filtering
- Error handling and validation
- Request/response interceptors
- Rate limiting ready
- Comprehensive error messages

### 🌐 TMDB Integration
- Fetch real movies from The Movie Database
- Trending movies, top-rated, popular
- Genre categorization
- Detailed movie information (cast, director, runtime)
- Movie search functionality

---

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library with Hooks
- **Vite** - Fast build tool
- **React Router** - Navigation
- **Axios** - HTTP client
- **Framer Motion** - Animations
- **Tailwind CSS** - Styling
- **Lucide Icons** - Icon library

### Backend
- **Node.js + Express** - REST API
- **Sequelize ORM** - Database ORM
- **MySQL** - Database
- **JWT** - Authentication
- **bcrypt** - Password hashing
- **express-validator** - Input validation
- **CORS** - Cross-origin requests

### Tools & Services
- **TMDB API** - Movie data
- **Nodemon** - Development server
- **concurrently** - Run multiple servers

---

## 📁 Project Structure

```
Netflix_Clone/
├── client/                          # Frontend React app
│   ├── src/
│   │   ├── components/             # Reusable React components
│   │   │   ├── HeroBanner.jsx      # Featured movies carousel
│   │   │   ├── MovieCard.jsx       # Movie card with hover effects
│   │   │   ├── MovieCarousel.jsx   # Horizontal scrollable carousel
│   │   │   ├── Navbar.jsx          # Navigation with search
│   │   │   └── SearchBar.jsx       # Advanced search component
│   │   ├── pages/                  # Page components
│   │   │   ├── Home.jsx            # Home page with all sections
│   │   │   ├── MovieDetails.jsx    # Movie detail page
│   │   │   ├── Watch.jsx           # Video player page
│   │   │   ├── Login.jsx           # Authentication
│   │   │   ├── Register.jsx        # User registration
│   │   │   ├── Profile.jsx         # User profile
│   │   │   ├── AdminDashboard.jsx  # Admin panel
│   │   │   └── NotFound.jsx        # 404 page
│   │   ├── context/                # React Context
│   │   │   ├── AuthContext.jsx     # Auth state management
│   │   │   └── ThemeContext.jsx    # Theme management
│   │   ├── hooks/                  # Custom hooks
│   │   │   ├── useDebounce.jsx     # Debounced search
│   │   │   └── useAuth.jsx         # Auth hook
│   │   ├── services/               # API services
│   │   │   └── api.js              # Comprehensive API calls
│   │   ├── routes/                 # Route configuration
│   │   │   └── Router.jsx          # React Router setup
│   │   ├── App.jsx                 # Main app component
│   │   ├── main.jsx                # Entry point
│   │   └── index.css               # Global styles
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
│
├── server/                          # Backend Express app
│   ├── controllers/                # Business logic
│   │   ├── authController.js       # Auth logic
│   │   ├── movieController.js      # Movie operations
│   │   ├── favoriteController.js   # Favorites logic
│   │   ├── historyController.js    # Watch history
│   │   ├── categoryController.js   # Categories
│   │   └── userController.js       # User profile
│   ├── models/                     # Sequelize models
│   │   ├── user.js
│   │   ├── movie.js
│   │   ├── category.js
│   │   ├── favorite.js
│   │   ├── history.js
│   │   └── index.js
│   ├── routes/                     # API endpoints
│   │   ├── auth.js
│   │   ├── movies.js
│   │   ├── categories.js
│   │   ├── favorites.js
│   │   ├── history.js
│   │   └── users.js
│   ├── middlewares/                # Express middlewares
│   │   ├── authMiddleware.js       # JWT verification
│   │   ├── errorMiddleware.js      # Error handling
│   │   └── validateMiddleware.js   # Input validation
│   ├── services/                   # Business services
│   │   └── tmdbService.js          # TMDB API integration
│   ├── config/                     # Configuration
│   │   ├── db.js                   # Database connection
│   │   └── jwt.js                  # JWT config
│   ├── validators/                 # Input validators
│   │   ├── authValidator.js
│   │   └── movieValidator.js
│   ├── utils/                      # Utilities
│   │   ├── response.js             # Response formatter
│   │   └── pagination.js           # Pagination helper
│   ├── seeders/                    # Database seeders
│   │   └── seed.js                 # Demo data
│   ├── app.js                      # Express app setup
│   ├── server.js                   # Server entry point
│   ├── package.json
│   └── .env                        # Environment variables

└── README.md                        # This file

---

## ⚙️ Setup Instructions

### Prerequisites
- **Node.js** (v18+)
- **npm** (v9+)
- **MySQL** (v8+)
- **Git**

### Step 1: Clone and Install Dependencies

```bash
# Navigate to project directory
cd Netflix_Clone

# Install root dependencies (for concurrently)
npm install

# Install dependencies (already done if using npm run from root)
# But you can install individually:
cd server && npm install
cd ../client && npm install
```

### Step 2: Database Setup

```bash
# Create a new MySQL database
mysql -u root -p
CREATE DATABASE netflix_clone CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
EXIT;
```

### Step 3: Configure Environment Variables

1. **Backend (.env)**
   - Copy `.env.example` to `.env` in the server directory
   - Update with your configuration (see Environment Variables section below)

2. **Frontend (.env)**
   - Create `.env` file in client directory with:
   ```env
   VITE_API_URL=http://localhost:5000/api
   VITE_TMDB_IMAGE_BASE_URL=https://image.tmdb.org/t/p/w500
   ```

### Step 4: Get TMDB API Key
1. Go to [https://www.themoviedb.org/settings/api](https://www.themoviedb.org/settings/api)
2. Sign up for free account
3. Create an API key
4. Add it to your `.env` file as `TMDB_API_KEY`

### Step 5: Start Development Servers

```bash
# From root directory - runs both frontend and backend
npm run dev

# Or run individually:
npm run server    # Backend only (port 5000)
npm run client    # Frontend only (port 3000/3001)
```

### Step 6: Seed Database (Optional)

```bash
cd server
npm run seed
```

---

## 🔑 Environment Variables

### Backend (.env) - Location: `/server/.env`

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASS=your_password_here
DB_NAME=netflix_clone
DB_PORT=3306

# JWT Authentication
JWT_SECRET=your-super-secret-jwt-key-min-32-chars-long
JWT_REFRESH_SECRET=your-super-secret-refresh-key-min-32-chars
JWT_EXPIRE=7d
JWT_REFRESH_EXPIRE=30d

# TMDB API (Get from https://www.themoviedb.org/settings/api)
TMDB_API_KEY=your_tmdb_api_key_here
TMDB_BASE_URL=https://api.themoviedb.org/3

# Optional: Email Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password

# Pagination
PAGE_LIMIT=20

# Logging
LOG_LEVEL=debug
```

### Frontend (.env) - Location: `/client/.env`

```env
VITE_API_URL=http://localhost:5000/api
VITE_TMDB_IMAGE_BASE_URL=https://image.tmdb.org/t/p/w500
```

---

## 📊 Database Schema

### Users Table
```sql
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  email VARCHAR(120) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  avatar VARCHAR(255),
  role ENUM('user', 'admin') DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Movies Table
```sql
CREATE TABLE movies (
  id INT PRIMARY KEY AUTO_INCREMENT,
  tmdb_id INT UNIQUE,
  category_id INT,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  thumbnail VARCHAR(255),
  banner VARCHAR(255),
  video_url VARCHAR(255),
  rating DECIMAL(3,1) DEFAULT 7.0,
  year INT,
  popularity DECIMAL(10,2),
  duration INT,
  release_date DATE,
  genres JSON,
  language VARCHAR(10) DEFAULT 'en',
  country VARCHAR(100),
  director VARCHAR(255),
  cast JSON,
  featured BOOLEAN DEFAULT FALSE,
  trending BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES categories(id)
);
```

### Categories Table
```sql
CREATE TABLE categories (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(80) UNIQUE NOT NULL
);
```

### Favorites Table
```sql
CREATE TABLE favorites (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  movie_id INT NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (movie_id) REFERENCES movies(id) ON DELETE CASCADE,
  UNIQUE KEY unique_favorite (user_id, movie_id)
);
```

### Watch History Table
```sql
CREATE TABLE watch_history (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  movie_id INT NOT NULL,
  progress DECIMAL(5,2) DEFAULT 0,
  watched_duration INT DEFAULT 0,
  last_watched TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (movie_id) REFERENCES movies(id) ON DELETE CASCADE,
  UNIQUE KEY unique_history (user_id, movie_id)
);
```

---

## 🚀 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Endpoints

#### Register
```
POST /auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "avatar": "https://avatar-url.com/avatar.jpg"
}

Response: { accessToken, refreshToken, user }
```

#### Login
```
POST /auth/login
{
  "email": "user@example.com",
  "password": "password123"
}

Response: { accessToken, refreshToken, user }
```

### Movie Endpoints

#### Get All Movies
```
GET /movies?page=1&limit=12&sortBy=popularity&order=DESC
```

#### Get Movie Details
```
GET /movies/:id
```

#### Get Trending Movies
```
GET /movies/trending?limit=10
```

#### Search Movies
```
GET /movies/search?q=query&categoryId=1&year=2024&minRating=7&page=1&limit=10
```

### Favorites Endpoints

#### Get Favorites
```
GET /favorites?page=1&limit=12
Headers: Authorization: Bearer token
```

#### Add to Favorites
```
POST /favorites
Headers: Authorization: Bearer token
{
  "movieId": 123
}
```

#### Remove from Favorites
```
DELETE /favorites/:movieId
Headers: Authorization: Bearer token
```

### Watch History Endpoints

#### Save Watch Progress
```
POST /history
Headers: Authorization: Bearer token
{
  "movieId": 123,
  "progress": 50,
  "watchedDuration": 1800
}
```

#### Get Watch History
```
GET /history?page=1&limit=12
Headers: Authorization: Bearer token
```

#### Get Continue Watching
```
GET /history/continue-watching
Headers: Authorization: Bearer token
```

---

## 🎨 Frontend Features Implementation

### Key Components

#### 1. HeroBanner
- Autoplay carousel with featured movies
- Play and Info buttons
- Dynamic gradient overlay
- Mute toggle
- Carousel navigation

#### 2. MovieCard
- Hover effects with scale and overlay
- Play button action
- Favorite toggle with heart icon
- Rating badge
- Featured/Trending badges
- Meta information display

#### 3. MovieCarousel
- Horizontal scrolling
- Navigation arrows
- Smooth animations
- Responsive layout

#### 4. Search & Filter
- Debounced search input
- Category filtering
- Year and rating filters
- Real-time results

---

## 🚀 Deployment

### Frontend Deployment (Vercel)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
cd client
vercel

# Configure environment variables in Vercel dashboard
```

### Backend Deployment (Render/Railway)

#### Render.com
1. Push code to GitHub
2. Create new Web Service
3. Connect GitHub repository
4. Set environment variables
5. Deploy

#### Railway.app
1. Connect GitHub account
2. Create new project
3. Deploy from repository
4. Set environment variables

### Database Deployment

#### PlanetScale (MySQL)
1. Create account at planetscale.com
2. Create new database
3. Get connection string
4. Update `.env` with connection details

#### AWS RDS
1. Create RDS instance
2. Configure security groups
3. Get endpoint
4. Update database credentials in `.env`

---

## 📝 Common Issues & Solutions

### Issue: "Database connection failed"
**Solution:**
- Ensure MySQL is running
- Check credentials in `.env`
- Verify database exists
- Check network connectivity

### Issue: "TMDB API key invalid"
**Solution:**
- Verify API key from TMDB website
- Check key in `.env`
- Ensure TMDB account is active

### Issue: "CORS error"
**Solution:**
- Check `CORS` configuration in `server/app.js`
- Ensure frontend URL is whitelisted
- Verify API URL in frontend `.env`

### Issue: "Token expired"
**Solution:**
- Token refresh is automatic via interceptor
- Clear localStorage if issues persist
- Re-login required if refresh token expired

---

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [Sequelize ORM](https://sequelize.org)
- [TMDB API](https://www.themoviedb.org/settings/api)
- [Framer Motion](https://www.framer.com/motion)
- [Tailwind CSS](https://tailwindcss.com)

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:
1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

---

## 📄 License

This project is open source and available under the MIT License.

---

## 📧 Support

For support, email support@netflixclone.dev or open an issue on GitHub.

---

**Happy Coding! 🎉**
