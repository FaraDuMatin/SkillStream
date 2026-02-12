# Full-Stack Web Application

A containerized full-stack web application using **ASP.NET Core Web API**, **React.js**, **PostgreSQL**, and **Docker**.

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        Docker Network                           │
│                                                                 │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐     │
│  │   Frontend   │    │   Backend    │    │   Database   │     │
│  │   (React)    │───▶│ (ASP.NET)    │───▶│ (PostgreSQL) │     │
│  │   Port 3000  │    │   Port 5000  │    │   Port 5432  │     │
│  │              │    │              │    │              │     │
│  │  nginx:80    │    │  Kestrel:8080│    │  postgres:5432│    │
│  └──────────────┘    └──────────────┘    └──────────────┘     │
│         │                   │                    │             │
└─────────│───────────────────│────────────────────│─────────────┘
          │                   │                    │
     Browser               REST API          Persistent
     Access               Endpoints           Storage
```

## 📁 Project Structure

```
project-root/
│
├── backend/                    # ASP.NET Core Web API
│   ├── Controllers/            # API endpoints
│   │   ├── ItemsController.cs  # CRUD operations for items
│   │   └── HealthController.cs # Health check endpoint
│   ├── Services/               # Business logic layer
│   │   ├── IItemService.cs     # Service interface
│   │   └── ItemService.cs      # Service implementation
│   ├── Repositories/           # Data access layer
│   │   ├── IItemRepository.cs  # Repository interface
│   │   └── ItemRepository.cs   # Repository implementation
│   ├── Models/                 # Domain models
│   │   ├── Item.cs             # Entity model
│   │   └── DTOs/               # Data Transfer Objects
│   │       └── ItemDto.cs      # API request/response DTOs
│   ├── Data/                   # Database context
│   │   └── AppDbContext.cs     # EF Core DbContext
│   ├── Migrations/             # EF Core migrations
│   ├── Program.cs              # Application entry point
│   ├── appsettings.json        # Configuration
│   ├── backend.csproj          # Project file
│   └── Dockerfile              # Backend container config
│
├── frontend/                   # React.js Application
│   ├── public/                 # Static files
│   │   └── index.html          # HTML template
│   ├── src/                    # Source code
│   │   ├── App.js              # Main component
│   │   ├── index.js            # Entry point
│   │   ├── index.css           # Styles
│   │   └── services/           # API communication
│   │       └── api.js          # Axios HTTP client
│   ├── package.json            # Dependencies
│   ├── nginx.conf              # Nginx configuration
│   └── Dockerfile              # Frontend container config
│
└── docker-compose.yml          # Multi-container orchestration
```

## 🐳 Container Roles

| Container | Role | Port | Technology |
|-----------|------|------|------------|
| **postgres** | Database | 5432 | PostgreSQL 16 Alpine |
| **backend** | REST API | 5000 (→8080) | ASP.NET Core 8.0 |
| **frontend** | Web UI | 3000 (→80) | React + Nginx |

## 🔌 How Components Connect

### Backend → PostgreSQL
```csharp
// Connection string in appsettings.json or environment variable
"ConnectionStrings": {
  "DefaultConnection": "Host=postgres;Port=5432;Database=appdb;Username=appuser;Password=apppassword"
}

// Entity Framework Core configuration in Program.cs
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseNpgsql(builder.Configuration.GetConnectionString("DefaultConnection")));
```

### React → Backend API
```javascript
// In production: Nginx proxies /api/* to backend:8080/api/*
// In development: Direct calls to http://localhost:5000/api

// Using Axios for HTTP requests
const api = axios.create({
  baseURL: '/api',  // Proxied by nginx
});

// Example API call
const items = await api.get('/items');
```

## 🚀 Getting Started

### Prerequisites
- Docker Desktop installed
- Git (optional)

### Quick Start

1. **Clone/navigate to project folder:**
   ```bash
   cd project-root
   ```

2. **Build and start all containers:**
   ```bash
   docker-compose up --build
   ```

3. **Access the application:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000/api/items
   - Swagger UI: http://localhost:5000/swagger

4. **Stop the application:**
   ```bash
   docker-compose down
   ```

5. **Stop and remove data:**
   ```bash
   docker-compose down -v
   ```

## 🛠️ Development Setup

### Backend (ASP.NET Core)

```bash
cd backend

# Restore dependencies
dotnet restore

# Run locally (requires PostgreSQL running)
dotnet run

# Add new EF migration
dotnet ef migrations add MigrationName

# Update database
dotnet ef database update
```

### Frontend (React)

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/items` | Get all items |
| GET | `/api/items/{id}` | Get item by ID |
| POST | `/api/items` | Create new item |
| PUT | `/api/items/{id}` | Update item |
| DELETE | `/api/items/{id}` | Delete item |
| GET | `/api/health` | Health check |

### Example Request
```bash
# Create a new item
curl -X POST http://localhost:5000/api/items \
  -H "Content-Type: application/json" \
  -d '{"name":"New Item","description":"A test item","price":29.99}'
```

## ✅ Best Practices Implemented

### Service Separation
- **Database**: Isolated PostgreSQL with persistent volume
- **Backend**: Stateless API with DI and layered architecture
- **Frontend**: Static files served via Nginx with API proxy

### Architecture Patterns
- **Repository Pattern**: Abstracts data access logic
- **Service Layer**: Business logic separated from controllers
- **DTOs**: Clean API contracts, decoupled from entities
- **Dependency Injection**: Loosely coupled components

### Docker Best Practices
- **Multi-stage builds**: Smaller production images
- **Health checks**: Container orchestration support
- **Named volumes**: Persistent data storage
- **Custom network**: Isolated container communication
- **Environment variables**: Configuration injection

### Security Considerations
- CORS configured for frontend origin
- Environment-based configuration
- No secrets in source code (use Docker secrets in production)

## 🔧 Configuration

### Environment Variables

| Variable | Service | Description |
|----------|---------|-------------|
| `ASPNETCORE_ENVIRONMENT` | backend | Runtime environment |
| `ConnectionStrings__DefaultConnection` | backend | PostgreSQL connection |
| `POSTGRES_USER` | postgres | Database username |
| `POSTGRES_PASSWORD` | postgres | Database password |
| `POSTGRES_DB` | postgres | Database name |
| `REACT_APP_API_URL` | frontend | API base URL |

## 📝 License

MIT License
