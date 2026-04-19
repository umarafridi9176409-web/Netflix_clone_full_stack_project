# 🚀 Netflix Clone - Quick Start Guide

**Status**: Production-ready backend with frontend components ✨

## What's Already Done ✅

### Backend (Production-Ready)
- ✅ Complete Express API with all endpoints
- ✅ MySQL database schema
- ✅ JWT authentication & authorization
- ✅ All CRUD operations with role-based access
- ✅ TMDB API integration service
- ✅ Input validation & error handling
- ✅ Watch progress tracking
- ✅ Favorites system
- ✅ Search, filtering & pagination

### Frontend Components
- ✅ Enhanced MovieCard with hover effects
- ✅ HeroBanner carousel with autoplay
- ✅ Comprehensive API service
- ✅ Context & routing setup

---

## Getting Started (5 Minutes) ⚡

### Step 1: Setup Database
```bash
mysql -u root -p
CREATE DATABASE netflix_clone CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
EXIT;
```

### Step 2: Configure Environment
Edit `/server/.env`:
```env
DB_USER=root
DB_PASS=your_password
DB_NAME=netflix_clone
JWT_SECRET=your-secret-key-here
TMDB_API_KEY=your_tmdb_api_key
```

Edit `/client/.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

### Step 3: Start Development
```bash
# From root directory
npm run dev

# Frontend: http://localhost:3001
# Backend: http://localhost:5000
```

---

## Key API Endpoints 🔌

### Movies
- `GET /api/movies` - All movies with filters
- `GET /api/movies/trending` - Trending movies
- `GET /api/movies/featured` - Featured carousel
- `GET /api/movies/:id` - Movie details
- `GET /api/movies/search?q=query` - Search

### Authentication
- `POST /api/auth/register` - Sign up
- `POST /api/auth/login` - Sign in
- `POST /api/auth/refresh` - Refresh token

### User Features
- `POST /api/favorites` - Add to favorites
- `DELETE /api/favorites/:movieId` - Remove from favorites
- `POST /api/history` - Save watch progress
- `GET /api/history/continue-watching` - Resume watching

---

## Component Usage Examples 📦

### MovieCard
```jsx
import MovieCard from './components/MovieCard';

<MovieCard movie={{
  id: 1,
  title: "Avatar",
  thumbnail: "...",
  rating: 8.5,
  year: 2024,
  trending: true
}} />
```

### HeroBanner
```jsx
import HeroBanner from './components/HeroBanner';

<HeroBanner movies={[...]} />
```

---

## Next Steps 🎯

### Immediate (High Priority)
1. ✏️ **MovieCarousel** - Horizontal scrolling component
2. ✏️ **Navbar** - With search and user menu
3. ✏️ **Home Page** - Layout with all sections
4. ✏️ **Movie Details** - Full page with similar movies
5. ✏️ **Watch Page** - Video player with progress tracking

### Medium Priority
1. 👤 **Profile Page** - User preferences & settings
2. 🔍 **Search Page** - Advanced filtering interface
3. ⭐ **Favorites Page** - My List view
4. 👨‍💼 **Admin Dashboard** - Manage content

### Lower Priority
1. 📱 **Mobile Optimization** - Better mobile UX
2. 🌙 **Dark/Light Mode** - Theme toggle
3. 📧 **Notifications** - New releases alert
4. 🔔 **Social** - Share & recommendations

---

## Database Seeding 🌱

Add test movies:
```bash
cd server
npm run seed
```

Or manually insert from TMDB:
```javascript
// Example using TMDB service
const { fetchPopularMovies, normalizeMovie } = require('./services/tmdbService');
const movies = await fetchPopularMovies();
const normalized = movies.map(m => normalizeMovie(m, categoryId));
await Movie.bulkCreate(normalized);
```

---

## Authentication Flow 🔐

1. **Register**: User signs up → Password hashed → JWT tokens generated
2. **Login**: Credentials verified → JWT + Refresh token returned
3. **Protected Routes**: Authorization header with token
4. **Token Refresh**: Auto-refresh on 401 response
5. **Logout**: Tokens cleared from localStorage

---

## File Structure Essentials 📁

```
/server
  .env                 ← Configure database & TMDB here
  /controllers         ← Business logic
  /models              ← Database schemas
  /routes              ← API endpoints
  /services            ← TMDB integration

/client
  .env                 ← API URL configuration
  /src/components      ← React components
  /src/pages           ← Page layouts
  /src/services/api.js ← All API calls
```

---

## Common Tasks 🔧

### Add a New Movie to Database
```javascript
const movie = await Movie.create({
  tmdbId: 550,
  title: "Fight Club",
  description: "...",
  thumbnail: "...",
  banner: "...",
  rating: 8.8,
  year: 1999,
  categoryId: 1
});
```

### Fetch from TMDB and Save
```javascript
const { fetchPopularMovies, normalizeMovie } = require('./services/tmdbService');
const tmdbMovies = await fetchPopularMovies();
for (let movie of tmdbMovies) {
  await Movie.create(normalizeMovie(movie, categoryId));
}
```

### Create Admin User
```javascript
const { User } = require('./models');
const bcrypt = require('bcrypt');

await User.create({
  email: 'admin@netflix.com',
  password: await bcrypt.hash('admin123', 12),
  role: 'admin'
});
```

---

## Troubleshooting 🔧

**Backend won't start?**
- Check MySQL is running: `mysql -u root -p`
- Check `.env` file exists
- Check port 5000 is available: `netstat -tulpn | grep 5000`

**API 401 Unauthorized?**
- Ensure token is in request header: `Authorization: Bearer token`
- Check token hasn't expired
- Verify JWT_SECRET in .env

**TMDB returns empty?**
- Verify TMDB_API_KEY in .env
- Check API key is valid
- Ensure network connectivity

**Database connection failed?**
- MySQL service running?
- Correct credentials in .env?
- Database exists?

---

## Performance Tips ⚡

- Use pagination for large lists
- Lazy load images with Intersection Observer
- Cache API responses with React Query
- Implement infinite scroll for movie lists
- Debounce search input (already in useDebounce)

---

## Security Checklist 🔒

- ✅ Passwords hashed with bcrypt
- ✅ JWT tokens with expiry
- ✅ Role-based access control
- ✅ CORS enabled for development
- ⚠️ TODO: Add rate limiting in production
- ⚠️ TODO: Validate all user inputs
- ⚠️ TODO: Use HTTPS in production

---

## Deployment Checklist 🚀

- [ ] Environment variables configured
- [ ] Database migrations run
- [ ] Frontend built (`npm run build`)
- [ ] Backend tested
- [ ] HTTPS enabled
- [ ] CORS configured for production domain
- [ ] Database backups configured
- [ ] Error monitoring setup
- [ ] CDN for static assets
- [ ] Rate limiting enabled

---

## Support & Resources 📚

- API Docs: [See NETFLIX_CLONE_GUIDE.md](./NETFLIX_CLONE_GUIDE.md)
- TMDB Docs: https://www.themoviedb.org/settings/api
- React: https://react.dev
- Express: https://expressjs.com
- Tailwind: https://tailwindcss.com

---

**Built with ❤️ using React, Express, and MySQL**
