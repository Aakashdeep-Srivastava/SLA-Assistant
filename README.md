# 🌱 Sustainable Lifestyle Assistant (SLA)

> AI-powered sustainability coach with culturally-relevant recommendations

[![Version](https://img.shields.io/badge/version-1.0.0-green.svg)](https://github.com/yourusername/sla)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Frontend](https://img.shields.io/badge/deploy-vercel-black.svg)](https://vercel.com)
[![Backend](https://img.shields.io/badge/deploy-gcp-blue.svg)](https://cloud.google.com)
[![Database](https://img.shields.io/badge/database-supabase-green.svg)](https://supabase.com)

## 📋 Table of Contents

- [🎯 Overview](#-overview)
- [🏗️ Architecture](#️-architecture)
- [🚀 Quick Start](#-quick-start)
- [💻 Local Development](#-local-development)
- [🌐 Deployment](#-deployment)
- [🔧 API Documentation](#-api-documentation)
- [🧪 Testing](#-testing)
- [🔒 Security](#-security)
- [🤝 Contributing](#-contributing)

## 🎯 Overview

The Sustainable Lifestyle Assistant (SLA) is a comprehensive full-stack web application that helps users adopt sustainable practices through:

- **🤖 AI-Powered Coaching**: Conversational interface with Anthropic's Claude
- **🌍 Cultural Intelligence**: Personalized recommendations using cultural preferences
- **📊 Habit Tracking**: Visual progress tracking with environmental impact metrics
- **⚡ Real-time Sync**: Supabase backend with live data synchronization
- **📱 PWA Ready**: Mobile-optimized with offline capabilities

### 🎨 Key Features

- ✅ **Conversational AI Coach** - Natural language sustainability guidance
- ✅ **Cultural Recommendations** - Personalized suggestions based on preferences
- ✅ **Habit Tracking System** - Visual progress with CO₂, water, and waste impact
- ✅ **Progressive Web App** - Mobile-optimized with offline capabilities
- ✅ **Real-time Sync** - Live data updates across devices
- ✅ **Privacy-First** - Secure authentication and data protection

## 🏗️ Architecture

### 🎯 System Architecture

```mermaid
graph TB
    subgraph "Client Layer"
        U[👤 User] --> FE[🌐 Frontend<br/>React PWA]
    end
    
    subgraph "Application Layer"
        FE --> BE[⚡ Backend API<br/>Node.js + Express]
        BE --> AI[🤖 Anthropic Claude<br/>AI Coach]
        BE --> CU[🌍 Qloo API<br/>Cultural Insights]
    end
    
    subgraph "Data Layer"
        BE --> DB[(🗄️ Supabase<br/>PostgreSQL + Auth)]
        BE --> CACHE[(🔄 Redis<br/>Caching)]
    end
    
    subgraph "Deployment"
        FE -.-> V[📦 Vercel<br/>Frontend Hosting]
        BE -.-> GCP[☁️ Google Cloud<br/>Backend Hosting]
        DB -.-> SB[🏗️ Supabase<br/>Database Hosting]
    end
    
    style FE fill:#10b981
    style BE fill:#3b82f6
    style DB fill:#8b5cf6
    style AI fill:#f59e0b
    style CU fill:#ef4444
```

### 🐳 Docker Architecture

```mermaid
graph LR
    subgraph "Docker Environment"
        subgraph "Frontend Container"
            FE[React App] --> NGINX[Nginx Server]
        end
        
        subgraph "Backend Container"
            API[Node.js API] --> EXPRESS[Express Server]
        end
        
        subgraph "Cache Container"
            REDIS[(Redis Cache)]
        end
        
        NGINX <--> API
        API <--> REDIS
    end
    
    subgraph "External Services"
        SUPABASE[(Supabase DB)]
        ANTHROPIC[Anthropic AI]
        QLOO[Qloo API]
    end
    
    API <--> SUPABASE
    API <--> ANTHROPIC
    API <--> QLOO
    
    style FE fill:#10b981
    style API fill:#3b82f6
    style REDIS fill:#ef4444
    style SUPABASE fill:#8b5cf6
```

### 📊 Data Flow Architecture

```mermaid
sequenceDiagram
    participant U as 👤 User
    participant F as 🌐 Frontend
    participant B as ⚡ Backend
    participant D as 🗄️ Database
    participant A as 🤖 AI Service
    
    U->>F: Interact with App
    F->>B: API Request
    B->>D: Query Data
    D-->>B: Return Data
    B->>A: AI Processing
    A-->>B: AI Response
    B-->>F: JSON Response
    F-->>U: Updated UI
```

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18+ and npm
- **Git** for version control
- **Supabase** account (free tier available)
- **Google Cloud Platform** account
- **Vercel** account (optional, for frontend deployment)

### 1. Clone Repository

```bash
git clone https://github.com/yourusername/sustainable-lifestyle-assistant.git
cd sustainable-lifestyle-assistant
```

### 2. Install All Dependencies

```bash
# Install root workspace dependencies
npm install

# Install all project dependencies (frontend + backend)
npm run install:all
```

### 3. Environment Setup

#### Frontend Environment
```bash
cd frontend
cp .env.example .env
# Edit frontend/.env with your configuration
```

#### Backend Environment
```bash
cd backend
cp .env.example .env
# Edit backend/.env with your API keys
```

### 4. Database Setup

```bash
# Run Supabase migrations (if using Supabase CLI)
npx supabase db push

# Or manually run the SQL migrations in your Supabase dashboard
```

### 5. Start Development Servers

```bash
# Start both frontend and backend concurrently
npm run dev

# Or start them separately:
npm run dev:frontend  # Frontend on http://localhost:5173
npm run dev:backend   # Backend on http://localhost:3000
```

🎉 **Application running at:**
- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:3000
- **API Health**: http://localhost:3000/health

## 💻 Local Development

### 🐳 Docker Development (Recommended)

The easiest way to run the application is using Docker:

```bash
# Clone repository
git clone https://github.com/yourusername/sustainable-lifestyle-assistant.git
cd sustainable-lifestyle-assistant

# Setup environment variables
cp .env.docker .env
# Edit .env with your actual API keys and Supabase credentials

# Start development environment
make dev
# OR
docker-compose -f docker-compose.dev.yml up -d

# View logs
make logs

# Stop services
make down
```

**Services will be available at:**
- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:3000
- **Redis**: localhost:6379

### 🐳 Docker Production

```bash
# Build and start production environment
make prod
# OR
docker-compose up -d

# Services available at:
# Frontend: http://localhost:3001
# Backend: http://localhost:3000
```

### 📋 Docker Commands Reference

```bash
make help          # Show all available commands
make build         # Build all Docker images
make up            # Start production environment
make dev           # Start development environment
make down          # Stop all services
make logs          # View service logs
make clean         # Clean up all containers and images
make restart       # Restart all services
make health        # Check service health
```

### 🔧 Manual Development (Alternative)
```
│   │   ├── 📁 components/          # React components
│   │   │   ├── HabitTracker.tsx    # Habit tracking
│   │   │   └── apiService.ts       # Backend API client
│   │   ├── 📁 hooks/               # Custom React hooks
│   │   │   └── useAuth.ts          # Authentication hook
│   │   ├── 📁 context/             # React context providers
│   │   │   └── AppContext.tsx      # Global app context
│   │   ├── 📁 lib/                 # Utility libraries
│   │   │   └── supabase.ts         # Supabase client
│   │   ├── 📁 types/               # TypeScript definitions
│   │   ├── App.tsx                 # Main App component
│   │   ├── main.tsx                # React entry point
│   │   └── index.css               # Global styles
│   ├── 📁 public/                  # Static assets
│   │   ├── manifest.json           # PWA manifest
│   │   └── sw.js                   # Service worker
│   ├── package.json                # Frontend dependencies
│   ├── vite.config.ts              # Vite configuration
│   ├── tailwind.config.js          # Tailwind CSS config
│   └── .env.example                # Environment template
├── 📁 backend/                     # Node.js API Backend
│   ├── 📁 src/
│   │   ├── 📁 controllers/         # API route controllers
│   │   │   ├── AuthController.ts   # Authentication logic
│   │   │   ├── ChatController.ts   # AI chat handling
│   │   │   ├── HabitController.ts  # Habit CRUD operations
│   │   │   ├── RecommendationController.ts # Recommendations
│   │   │   └── UserController.ts   # User profile management
│   │   ├── 📁 services/            # Business logic services
│   │   │   ├── AnthropicService.ts # AI integration
│   │   │   ├── ChatService.ts      # Chat management
│   │   │   ├── HabitService.ts     # Habit operations
│   │   │   ├── QlooService.ts      # Cultural insights
│   │   │   ├── RecommendationService.ts # Recommendations
│   │   │   └── UserService.ts      # User operations
│   │   ├── 📁 routes/              # Express routes
│   │   │   ├── auth.ts             # Authentication routes
│   │   │   ├── chat.ts             # Chat routes
│   │   │   ├── habits.ts           # Habit routes
│   │   │   ├── recommendations.ts  # Recommendation routes
│   │   │   └── user.ts             # User routes
│   │   ├── 📁 middleware/          # Express middleware
│   │   │   ├── auth.ts             # JWT authentication
│   │   │   ├── errorHandler.ts     # Error handling
│   │   │   ├── rateLimiter.ts      # Rate limiting
│   │   │   └── validation.ts       # Request validation
│   │   ├── 📁 schemas/             # Validation schemas
│   │   │   ├── auth.ts             # Auth validation
│   │   │   ├── chat.ts             # Chat validation
│   │   │   ├── habit.ts            # Habit validation
│   │   │   ├── recommendation.ts   # Recommendation validation
│   │   │   └── user.ts             # User validation
│   │   ├── 📁 config/              # Configuration files
│   │   │   ├── environment.ts      # Environment config
│   │   │   └── supabase.ts         # Supabase client
│   │   └── index.ts                # Server entry point
│   ├── package.json                # Backend dependencies
│   ├── tsconfig.json               # TypeScript config
│   ├── Dockerfile                  # Container configuration
│   ├── cloudbuild.yaml             # GCP deployment config
│   └── .env.example                # Environment template
├── 📁 supabase/                    # Database migrations
│   └── 📁 migrations/              # SQL migration files
├── package.json                    # Root workspace config
└── README.md                       # This file
```

### Development Workflow

1. **Feature Development**
   ```bash
   git checkout -b feature/your-feature-name
   # Make your changes
   git commit -m "feat: add your feature"
   git push origin feature/your-feature-name
   ```

2. **Testing**
   ```bash
   # Frontend tests
   cd frontend && npm test
   
   # Backend tests
   cd backend && npm test
   ```

3. **Code Quality**
   ```bash
   # Linting
   npm run lint
   
   # Type checking
   npm run type-check
   ```

## 🌐 Deployment

### 🐳 Docker Deployment Options

#### Option 1: Docker Hub + Cloud Run

```bash
# Build and push images to Docker Hub
docker build -t yourusername/sla-frontend ./frontend
docker build -t yourusername/sla-backend ./backend

docker push yourusername/sla-frontend
docker push yourusername/sla-backend

# Deploy to GCP Cloud Run
gcloud run deploy sla-frontend \
  --image yourusername/sla-frontend \
  --platform managed \
  --region us-central1 \
  --port 80

gcloud run deploy sla-backend \
  --image yourusername/sla-backend \
  --platform managed \
  --region us-central1 \
  --port 3000
```

#### Option 2: Google Cloud Build with Docker

```bash
# Build and deploy using Cloud Build
gcloud builds submit --config=backend/cloudbuild.yaml ./backend
```

#### Option 3: Docker Compose on VPS

```bash
# On your VPS server
git clone your-repo
cd sustainable-lifestyle-assistant
cp .env.docker .env
# Edit .env with production values

# Start production environment
docker-compose up -d

# Setup reverse proxy (nginx)
# Point your domain to the VPS
```

### Frontend Deployment (Vercel)

#### Option 1: Vercel CLI (Recommended)

```bash
cd frontend

# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy to production
vercel --prod
```

#### Option 2: GitHub Integration

1. Push code to GitHub
2. Connect repository to Vercel
3. Configure environment variables in Vercel dashboard
4. Deploy automatically on push to main branch

#### Frontend Environment Variables (Vercel)

```bash
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
VITE_API_URL=https://your-backend-url.run.app
```

### Backend Deployment (Google Cloud Platform)

#### Option 1: Cloud Run (Recommended)

```bash
cd backend

# Install Google Cloud CLI
# https://cloud.google.com/sdk/docs/install

# Login to GCP
gcloud auth login

# Set project
gcloud config set project YOUR_PROJECT_ID

# Enable required APIs
gcloud services enable run.googleapis.com
gcloud services enable cloudbuild.googleapis.com

# Deploy to Cloud Run
gcloud run deploy sla-backend \
  --source . \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --port 3000 \
  --memory 1Gi \
  --cpu 1 \
  --max-instances 100
```

#### Option 2: Cloud Functions

```bash
# Deploy as Cloud Function
gcloud functions deploy sla-api \
  --runtime nodejs18 \
  --trigger-http \
  --allow-unauthenticated \
  --memory 1GB \
  --timeout 60s
```

#### Option 3: Automated Deployment with Cloud Build

```bash
# Setup Cloud Build trigger
gcloud builds triggers create github \
  --repo-name=sustainable-lifestyle-assistant \
  --repo-owner=yourusername \
  --branch-pattern="^main$" \
  --build-config=backend/cloudbuild.yaml
```

#### Backend Environment Variables (GCP)

```bash
# Set environment variables for Cloud Run
gcloud run services update sla-backend \
  --set-env-vars="NODE_ENV=production,SUPABASE_URL=your-url,SUPABASE_SERVICE_ROLE_KEY=your-key,ANTHROPIC_API_KEY=your-key,JWT_SECRET=your-secret"
```

### Database Deployment (Supabase)

1. **Create Supabase Project**
   ```bash
   # Go to https://supabase.com
   # Create new project
   # Note your project URL and keys
   ```

2. **Run Migrations**
   ```bash
   # Using Supabase CLI
   npx supabase db push
   
   # Or manually run SQL files in Supabase dashboard
   ```

3. **Configure RLS Policies**
   ```sql
   -- Policies are automatically created via migrations
   -- Check Supabase dashboard for verification
   ```

## 🔧 API Documentation

### Base URL
- **Development**: `http://localhost:3000/api`
- **Production**: `https://your-backend-url.run.app/api`

### Authentication Endpoints

```typescript
POST /api/auth/register
Body: {
  email: string,
  password: string,
  name: string,
  location?: string,
  cultural_preferences?: string[],
  sustainability_level?: number (1-5)
}

POST /api/auth/login
Body: {
  email: string,
  password: string
}

POST /api/auth/logout
Headers: Authorization: Bearer <token>

POST /api/auth/refresh
Body: {
  refresh_token: string
}
```

### Chat Endpoints

```typescript
POST /api/chat/message
Headers: Authorization: Bearer <token>
Body: {
  message: string,
  context?: {
    location?: string,
    previousTopics?: string[],
    userPreferences?: string[]
  }
}

GET /api/chat/history?limit=50&offset=0
Headers: Authorization: Bearer <token>

DELETE /api/chat/history
Headers: Authorization: Bearer <token>
```

### Habit Endpoints

```typescript
GET /api/habits
Headers: Authorization: Bearer <token>

POST /api/habits
Headers: Authorization: Bearer <token>
Body: {
  title: string,
  category: string,
  frequency: 'daily' | 'weekly' | 'monthly',
  target?: number,
  color?: string
}

PUT /api/habits/:id
Headers: Authorization: Bearer <token>
Body: {
  title?: string,
  category?: string,
  frequency?: 'daily' | 'weekly' | 'monthly',
  target?: number,
  color?: string
}

DELETE /api/habits/:id
Headers: Authorization: Bearer <token>

POST /api/habits/:id/complete
Headers: Authorization: Bearer <token>
```

### Recommendation Endpoints

```typescript
POST /api/recommendations
Headers: Authorization: Bearer <token>
Body: {
  category: string,
  location?: {
    lat?: number,
    lng?: number,
    city?: string
  },
  preferences?: string[]
}

GET /api/recommendations
Headers: Authorization: Bearer <token>

POST /api/recommendations/:id/save
Headers: Authorization: Bearer <token>
```

### User Endpoints

```typescript
GET /api/user/profile
Headers: Authorization: Bearer <token>

PUT /api/user/profile
Headers: Authorization: Bearer <token>
Body: {
  name?: string,
  location?: string,
  cultural_preferences?: string[],
  sustainability_level?: number (1-5),
  avatar_url?: string
}

GET /api/user/stats
Headers: Authorization: Bearer <token>
```

### Example API Usage

```typescript
// Send chat message
const response = await fetch('/api/chat/message', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({
    message: "How can I reduce my carbon footprint?",
    context: {
      location: "San Francisco",
      previousTopics: ["transportation"]
    }
  })
});

const data = await response.json();
console.log(data.response.text);

// Create a habit
const habitResponse = await fetch('/api/habits', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({
    title: "Use reusable water bottle",
    category: "waste_reduction",
    frequency: "daily",
    target: 1
  })
});
```

## 🧪 Testing

### Frontend Testing

```bash
cd frontend

# Unit tests
npm test

# E2E tests (if configured)
npm run test:e2e

# Coverage report
npm run test:coverage
```

### Backend Testing

```bash
cd backend

# Unit tests
npm test

# Integration tests
npm run test:integration

# API tests
npm run test:api
```

### Manual Testing Checklist

#### Authentication Flow
- [ ] User registration with profile creation
- [ ] User login with JWT token generation
- [ ] Protected route access with valid tokens
- [ ] Token refresh functionality
- [ ] Logout and session cleanup

#### Chat Interface
- [ ] Send messages to AI coach
- [ ] Receive contextual responses
- [ ] Message history persistence
- [ ] Error handling for failed requests

#### Habit Tracking
- [ ] Create new habits with categories
- [ ] Update habit progress
- [ ] Complete habits and update streaks
- [ ] Delete habits with confirmation
- [ ] View environmental impact metrics

#### Recommendations
- [ ] Generate personalized recommendations
- [ ] Filter by categories
- [ ] Save favorite recommendations
- [ ] Cultural matching scores

#### User Profile
- [ ] View and edit profile information
- [ ] Update cultural preferences
- [ ] View sustainability statistics
- [ ] Avatar upload (if implemented)

## 🔒 Security

### Authentication Flow

1. User registers/logs in via Supabase Auth
2. Frontend receives JWT token
3. Token included in API requests
4. Backend validates token with Supabase
5. User data accessed via RLS policies

### Security Features

- ✅ **JWT Authentication** - Secure token-based auth
- ✅ **Row Level Security** - Database-level access control
- ✅ **Rate Limiting** - API abuse prevention (100 requests/15min)
- ✅ **Input Validation** - Joi schema validation on all endpoints
- ✅ **CORS Protection** - Cross-origin request filtering
- ✅ **Helmet.js** - Security headers (CSP, HSTS, etc.)
- ✅ **Environment Variables** - Sensitive data protection
- ✅ **SQL Injection Prevention** - Parameterized queries
- ✅ **XSS Protection** - Input sanitization

### Security Best Practices

```typescript
// Example: Secure API request with authentication
const secureRequest = async (endpoint: string, options: RequestInit = {}) => {
  const { data: { session } } = await supabase.auth.getSession();
  
  return fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${session?.access_token}`,
      ...options.headers
    }
  });
};
```

## 📊 Monitoring & Analytics

### Application Monitoring

```bash
# Setup Google Cloud Monitoring
gcloud services enable monitoring.googleapis.com

# Setup error reporting
gcloud services enable clouderrorreporting.googleapis.com

# Setup logging
gcloud services enable logging.googleapis.com
```

### Performance Monitoring

- **Frontend**: Vercel Analytics + Web Vitals
- **Backend**: Google Cloud Monitoring + Logging
- **Database**: Supabase built-in monitoring
- **API**: Response time and error rate tracking

### Health Checks

```bash
# Backend health check
curl https://your-backend-url.run.app/health

# Expected response:
{
  "status": "healthy",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "version": "1.0.0"
}
```

## 🚀 Production Checklist

### Pre-Deployment

- [ ] Environment variables configured for all services
- [ ] Database migrations applied successfully
- [ ] SSL certificates configured (handled by Vercel/GCP)
- [ ] Domain names configured and DNS updated
- [ ] CDN setup (Vercel handles this automatically)
- [ ] Monitoring and alerting configured
- [ ] Backup strategy implemented for database
- [ ] Rate limiting configured and tested
- [ ] Security headers implemented
- [ ] Error tracking configured (Sentry recommended)

### Post-Deployment

- [ ] Health checks passing on all services
- [ ] Performance metrics baseline established
- [ ] Error tracking configured and alerts working
- [ ] User analytics setup (Google Analytics, etc.)
- [ ] Documentation updated with production URLs
- [ ] Team access configured for all platforms
- [ ] Load testing completed
- [ ] Security audit completed
- [ ] Backup and recovery procedures tested

### Environment Configuration

#### Production Environment Variables

**Frontend (Vercel)**
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
VITE_API_URL=https://your-backend-url.run.app
VITE_GA_TRACKING_ID=your-google-analytics-id
```

**Backend (GCP Cloud Run)**
```env
NODE_ENV=production
PORT=3000
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key
SUPABASE_ANON_KEY=your-supabase-anon-key
ANTHROPIC_API_KEY=your-anthropic-api-key
QLOO_API_KEY=your-qloo-api-key
JWT_SECRET=your-super-secret-jwt-key-here
CORS_ORIGIN=https://your-frontend-domain.vercel.app
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

## 🤝 Contributing

### Development Setup

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Make changes and add tests
4. Commit changes (`git commit -m 'feat: add amazing feature'`)
5. Push to branch (`git push origin feature/amazing-feature`)
6. Submit pull request

### Code Standards

- **TypeScript** for type safety
- **ESLint + Prettier** for code formatting
- **Conventional Commits** for commit messages
- **Jest** for testing (when implemented)
- **80%+ test coverage** required for new features

### Pull Request Process

1. Update documentation if needed
2. Add/update tests for new functionality
3. Ensure all CI checks pass
4. Request code review from maintainers
5. Merge after approval and CI success

## 📞 Support

### Getting Help

- 📖 **Documentation**: Check this README and `/docs` folder
- 🐛 **Bug Reports**: Create GitHub issue with reproduction steps
- 💡 **Feature Requests**: Open GitHub discussion
- 💬 **Questions**: Use GitHub discussions or contact team

### Troubleshooting

#### Common Issues

**Frontend won't start**
```bash
# Clear node_modules and reinstall
rm -rf frontend/node_modules frontend/package-lock.json
cd frontend && npm install
```

**Backend API errors**
```bash
# Check environment variables
cat backend/.env

# Check logs
cd backend && npm run dev
```

**Database connection issues**
```bash
# Verify Supabase credentials
npx supabase status

# Check RLS policies in Supabase dashboard
```

**Build failures**
```bash
# Clean build artifacts
npm run clean

# Reinstall all dependencies
npm run install:all

# Rebuild
npm run build
```

#### Performance Issues

- Check network requests in browser dev tools
- Monitor API response times
- Verify database query performance in Supabase
- Check Cloud Run logs for backend issues

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Anthropic** for Claude AI integration
- **Qloo** for cultural intelligence API
- **Supabase** for backend infrastructure
- **Vercel** for frontend hosting
- **Google Cloud Platform** for backend hosting
- **React Team** for the amazing framework
- **Tailwind CSS** for beautiful styling

---

**Built with ❤️ for a sustainable future** 🌍

For more information, visit our [documentation](./docs) or contact the development team.

### 🚀 Quick Commands Reference

```bash
# Development
npm run dev                 # Start both frontend and backend
npm run dev:frontend       # Start only frontend
npm run dev:backend        # Start only backend

# Building
npm run build              # Build both projects
npm run build:frontend     # Build only frontend
npm run build:backend      # Build only backend

# Deployment
npm run deploy:frontend    # Deploy frontend to Vercel
npm run deploy:backend     # Deploy backend to GCP

# Maintenance
npm run install:all        # Install all dependencies
npm run clean             # Clean all build artifacts
```

**Happy coding! 🚀**