# PA Network

A professional networking platform for Physician Assistants (PAs) and Pre-PAs (students/aspiring PAs) to connect, share experiences, and build community.

## Features

### User Management
- **Two User Types**: PA (Licensed Physician Assistants) and Pre-PA (Students/Aspiring PAs)
- **Secure Authentication**: JWT-based authentication system
- **Profile Management**: Customizable profiles with bio, location, specialty, certifications, and more
- **User Search**: Find and filter users by name, type, or specialty

### Networking
- **Connections**: Connect with other PAs and Pre-PAs
- **User Profiles**: View detailed profiles of other users
- **Network Discovery**: Browse and search the entire community

### Posts & Engagement
- **Create Posts**: Share updates, questions, advice, job postings, clinical cases, and news
- **Categories**: Organize posts by category (General, Question, Advice, Job Posting, Clinical Case, News)
- **Interactions**: Like posts and add comments
- **Feed Filtering**: Filter posts by category
- **Tags**: Add and search by tags

## Tech Stack

### Frontend
- React 18
- React Router v6
- Axios
- Custom CSS

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing

### DevOps
- Docker & Docker Compose
- Multi-stage builds for production

## Getting Started

### Prerequisites
- Node.js 18 or higher
- MongoDB 7.0 or higher (or use Docker)
- npm or yarn

### Installation

#### Option 1: Local Development (without Docker)

1. Clone the repository
```bash
git clone <repository-url>
cd engine
```

2. Install backend dependencies
```bash
npm install
```

3. Install frontend dependencies
```bash
cd client
npm install
cd ..
```

4. Create environment file
```bash
cp .env.example .env
```

5. Update `.env` with your configuration
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/pa-network
JWT_SECRET=your_secure_jwt_secret_here
NODE_ENV=development
```

6. Start MongoDB locally (if not using Docker)
```bash
# Using homebrew on macOS
brew services start mongodb-community

# Or using mongod directly
mongod --dbpath /path/to/data/directory
```

7. Run the application

In one terminal (backend):
```bash
npm run dev
```

In another terminal (frontend):
```bash
npm run client
```

The backend will run on `http://localhost:5000` and frontend on `http://localhost:3000`.

#### Option 2: Docker Development

1. Clone the repository
```bash
git clone <repository-url>
cd engine
```

2. Install dependencies for both frontend and backend
```bash
npm install
cd client && npm install && cd ..
```

3. Start with Docker Compose
```bash
docker-compose -f docker-compose.dev.yml up
```

This will start:
- MongoDB on port 27017
- Backend on port 5000
- Frontend on port 3000

#### Option 3: Production Docker

1. Build and run with Docker Compose
```bash
docker-compose up --build
```

This will:
- Build the production-optimized React app
- Start MongoDB
- Start the backend server serving the built React app

The application will be available at `http://localhost:5000`.

## Project Structure

```
engine/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/    # React components
│   │   │   ├── Auth.css
│   │   │   ├── CreatePost.css
│   │   │   ├── CreatePost.js
│   │   │   ├── Dashboard.css
│   │   │   ├── Dashboard.js
│   │   │   ├── Login.js
│   │   │   ├── Navbar.css
│   │   │   ├── Navbar.js
│   │   │   ├── Network.css
│   │   │   ├── Network.js
│   │   │   ├── Post.css
│   │   │   ├── Post.js
│   │   │   ├── Profile.css
│   │   │   ├── Profile.js
│   │   │   ├── Register.js
│   │   │   ├── UserProfile.css
│   │   │   └── UserProfile.js
│   │   ├── App.css
│   │   ├── App.js
│   │   ├── index.css
│   │   └── index.js
│   └── package.json
├── server/                 # Express backend
│   ├── config/
│   │   └── db.js          # Database connection
│   ├── middleware/
│   │   └── auth.js        # Authentication middleware
│   ├── models/
│   │   ├── Post.js        # Post model
│   │   └── User.js        # User model
│   ├── routes/
│   │   ├── auth.js        # Authentication routes
│   │   ├── posts.js       # Post routes
│   │   └── users.js       # User routes
│   └── index.js           # Server entry point
├── .env.example           # Example environment variables
├── .gitignore
├── docker-compose.dev.yml # Development Docker setup
├── docker-compose.yml     # Production Docker setup
├── Dockerfile             # Production Dockerfile
├── Dockerfile.dev         # Development Dockerfile
├── package.json           # Backend dependencies
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires authentication)

### Users
- `GET /api/users` - Search users (supports query params: search, userType, specialty)
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/profile` - Update own profile
- `POST /api/users/connect/:id` - Connect with user
- `DELETE /api/users/connect/:id` - Disconnect from user

### Posts
- `GET /api/posts` - Get all posts (supports pagination and category filter)
- `POST /api/posts` - Create new post
- `GET /api/posts/:id` - Get single post
- `PUT /api/posts/:id` - Update post
- `DELETE /api/posts/:id` - Delete post
- `POST /api/posts/:id/like` - Like/unlike post
- `POST /api/posts/:id/comments` - Add comment to post
- `DELETE /api/posts/:id/comments/:commentId` - Delete comment

## User Types

### PA (Physician Assistant)
Licensed PAs can add:
- Specialty (e.g., Emergency Medicine, Family Medicine)
- Certifications
- Location
- Bio

### Pre-PA (Student/Aspiring PA)
Pre-PAs can add:
- School/Program
- Expected graduation year
- Location
- Bio

## Security Features

- Password hashing using bcryptjs
- JWT token-based authentication
- Protected API routes
- Input validation with express-validator
- Environment variable configuration

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| PORT | Server port | 5000 |
| MONGODB_URI | MongoDB connection string | mongodb://localhost:27017/pa-network |
| JWT_SECRET | Secret key for JWT signing | (required) |
| NODE_ENV | Environment mode | development |

## Development Tips

1. **Hot Reloading**: Frontend uses React's hot reloading. Backend uses nodemon for auto-restart.

2. **Database Reset**: To reset the database during development:
```bash
# Connect to MongoDB
mongosh

# Switch to database
use pa-network

# Drop database
db.dropDatabase()
```

3. **Testing API**: Use tools like Postman or curl to test API endpoints.

4. **Debugging**: Check browser console for frontend errors and terminal for backend errors.

## Production Deployment

### Deploy with Docker

1. Set production environment variables
2. Build and run:
```bash
docker-compose up -d --build
```

### Deploy to Cloud Platforms

The application can be deployed to:
- AWS (EC2, ECS, Elastic Beanstalk)
- Google Cloud Platform (Cloud Run, Compute Engine)
- Azure (App Service, Container Instances)
- Heroku
- DigitalOcean

**Important**: Always set a strong `JWT_SECRET` in production and use a managed MongoDB service like MongoDB Atlas.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

MIT License

## Support

For issues and questions, please open an issue on the GitHub repository.

## Future Enhancements

- [ ] Direct messaging between users
- [ ] Email notifications
- [ ] File/image uploads for posts
- [ ] Job board with advanced filters
- [ ] Mentorship matching system
- [ ] Event calendar
- [ ] Mobile app (React Native)
- [ ] Advanced search with filters
- [ ] Post bookmarking
- [ ] User reputation/badges system
