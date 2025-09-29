# Task Management System

A full-stack task management application built with .NET Core Web API and Angular frontend.

## 🏗️ Architecture

- **Backend**: .NET Core 9.0 Web API with Entity Framework In-Memory Database
- **Frontend**: Angular 18 with TypeScript
- **Architecture Pattern**: Clean Architecture (Controller → Service → Repository)

## 🚀 Quick Start

### Prerequisites
- .NET 9.0 SDK
- Node.js 18+ and npm
- Git

### Backend Setup (TaskApi)
```bash
cd TaskApi
dotnet restore
dotnet run
```
API will be available at: `http://localhost:5255`

### Frontend Setup (TaskPresentation)
```bash
cd TaskPresentation
npm install
npm start
```
Application will be available at: `http://localhost:4200`

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/task` | Get all tasks |
| GET | `/api/task/{id}` | Get task by ID |
| POST | `/api/task` | Create new task |
| PUT | `/api/task/{id}` | Update task |
| DELETE | `/api/task/{id}` | Delete task |

### API Documentation
Swagger UI available at: `http://localhost:5255/swagger`

## 🎯 Features

### Backend Features
- ✅ RESTful API with full CRUD operations
- ✅ In-Memory database (Entity Framework Core)
- ✅ Data validation with Data Annotations
- ✅ Clean Architecture with separation of concerns
- ✅ Swagger documentation
- ✅ CORS configured for Angular frontend

### Frontend Features
- ✅ Responsive Angular application
- ✅ Task list with real-time operations
- ✅ Task creation and editing forms
- ✅ HTTP client integration with API
- ✅ TypeScript strongly typed models
- ✅ Component-based architecture

## 📁 Project Structure

```
TaskManagementSystem/
├── TaskApi/                     # .NET Core Web API
│   ├── Controllers/             # API Controllers
│   ├── Models/                  # Domain Models
│   ├── Services/                # Business Logic
│   ├── Repositories/            # Data Access Layer
│   ├── DTOs/                    # Data Transfer Objects
│   ├── Data/                    # DbContext
│   └── Program.cs               # Application Entry Point
└── TaskPresentation/            # Angular Frontend
    └── src/
        └── app/
            ├── components/      # Angular Components
            ├── services/        # HTTP Services
            └── models/          # TypeScript Models
```

## 🛠️ Technologies Used

### Backend Stack
- **Framework**: .NET Core 9.0 Web API
- **Database**: Entity Framework Core In-Memory
- **Documentation**: Swagger/OpenAPI
- **Dependencies**: Microsoft.EntityFrameworkCore.InMemory, Swashbuckle.AspNetCore

### Frontend Stack
- **Framework**: Angular 18
- **Language**: TypeScript 5.4
- **HTTP Client**: Angular HttpClient
- **Forms**: Template-driven forms
- **Testing**: Jasmine & Karma

## 💾 Data Model

### Task Entity
```csharp
public class TaskItem
{
    public int Id { get; set; }
    [Required]
    public string Title { get; set; }
    public string? Description { get; set; }
    public bool IsCompleted { get; set; }
    public DateTime CreatedAt { get; set; }
}
```

## 🔧 Development

### Build Commands
```bash
# Backend
cd TaskApi
dotnet build
dotnet test

# Frontend
cd TaskPresentation
npm run build
npm test
```

### Environment Configuration
- **API Base URL**: Configured in Angular environment files
- **CORS**: Enabled for `http://localhost:4200`
- **Database**: In-Memory (data resets on application restart)

## 📝 API Usage Examples

### Create Task
```bash
curl -X POST http://localhost:5255/api/task \
  -H "Content-Type: application/json" \
  -d '{"title":"New Task","description":"Task description"}'
```

### Get All Tasks
```bash
curl http://localhost:5255/api/task
```

### Update Task
```bash
curl -X PUT http://localhost:5255/api/task/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"Updated Task","description":"Updated description","isCompleted":true}'
```

## 🔍 Key Implementation Details

- **In-Memory Database**: Perfect for development and testing
- **CORS Configuration**: Allows Angular frontend communication
- **Clean Architecture**: Separation of concerns with interfaces
- **Validation**: Server-side validation with Data Annotations
- **TypeScript Models**: Strongly typed frontend models matching API DTOs
- **Reactive Programming**: RxJS observables for HTTP operations

## 🚀 Production Considerations

For production deployment:
1. Replace In-Memory database with SQL Server/PostgreSQL
2. Configure proper environment variables
3. Implement authentication and authorization
4. Add logging and monitoring
5. Set up proper CORS policies
6. Configure HTTPS
7. Implement error handling and user feedback

## 📄 License

This project is for educational purposes and demonstration of full-stack development with .NET Core and Angular.