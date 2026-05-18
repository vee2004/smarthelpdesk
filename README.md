# � SmartHelpdesk - Complete Full-Stack Application

AI-Powered IT Support Helpdesk System using **Microservices Architecture** with **Local AI Integration** + **React Frontend**

## 📋 Table of Contents
- [Overview](#overview)
- [Architecture](#architecture)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Quick Start](#quick-start)
- [Frontend Setup](#frontend-setup)
- [Backend Setup](#backend-setup)
- [Docker Deployment](#docker-deployment)
- [API Documentation](#api-documentation)
- [Database Configuration](#database-configuration)
- [Troubleshooting](#troubleshooting)

## 🌟 Overview

SmartHelpdesk is a **complete full-stack application** with microservices backend and modern React frontend. It leverages **local AI (Ollama with Llama 3.1)** to provide intelligent troubleshooting suggestions for IT support tickets. The system automatically generates AI-powered solutions when tickets are created.

## 🏗️ Architecture

```
┌─────────────────┐
│   React UI      │  Port 3000
│   (Frontend)    │
└────────┬────────┘
         │
         ↓
┌─────────────────┐
│  API Gateway    │  Port 8080
│ (Spring Cloud)  │
└────────┬────────┘
         │
    ┌────┴────┐
    ↓         ↓
┌──────┐  ┌──────┐
│Ticket│  │  AI  │
│Service│ │Service│
│ 8081 │  │ 8083 │
└──┬───┘  └──┬───┘
   │         │
   ↓         ↓
┌──────┐  ┌──────┐
│MySQL │  │Ollama│
│ 3306 │  │11434 │
└──────┘  └──────┘
```

### Services

1. **Gateway Service** (Port 8080)
   - Routes requests to microservices
   - CORS configuration
   - Central entry point

2. **Ticket Service** (Port 8081)
   - Manages helpdesk tickets
   - CRUD operations
   - MySQL database integration
   - Calls AI service for suggestions

3. **AI Service** (Port 8083)
   - Integrates with Ollama
   - Uses Llama 3.1 model
   - Generates troubleshooting suggestions

4. **Common DTO Module**
   - Shared data transfer objects
   - Request/response models

## ✨ Features

- ✅ **Microservices Architecture** with Spring Cloud Gateway
- ✅ **Local AI Integration** using Ollama (no API keys required)
- ✅ **RESTful APIs** with proper HTTP methods
- ✅ **MySQL Database** with JPA/Hibernate
- ✅ **Swagger/OpenAPI** documentation
- ✅ **Global Exception Handling**
- ✅ **Docker Support** with docker-compose
- ✅ **Clean Architecture** (Controller → Service → Repository)
- ✅ **CORS Configuration** for cross-origin requests

## 🛠️ Technology Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| Java | 17 | Programming Language |
| Spring Boot | 3.1.5 | Framework |
| Spring Cloud Gateway | 2022.0.4 | API Gateway |
| MySQL | 8.0 | Database |
| Ollama | Latest | Local AI Runtime |
| Llama 3.1 | Latest | AI Model |
| Docker | Latest | Containerization |
| Maven | 3.x | Build Tool |
| Lombok | Latest | Code Generation |
| SpringDoc OpenAPI | 2.2.0 | API Documentation |

## 📁 Project Structure

```
SmartHelpdesk/
├── pom.xml                          # Parent POM
├── docker-compose.yml               # Docker orchestration
├── .gitignore
├── README.md
│
├── common-dto/                      # Shared DTOs
│   ├── pom.xml
│   └── src/main/java/com/smarthelpdesk/dto/
│       ├── request/
│       │   ├── TicketRequest.java
│       │   └── AISuggestionRequest.java
│       └── response/
│           ├── TicketResponse.java
│           ├── AISuggestionResponse.java
│           └── ErrorResponse.java
│
├── gateway-service/                 # API Gateway
│   ├── pom.xml
│   ├── Dockerfile
│   └── src/main/
│       ├── java/com/smarthelpdesk/gateway/
│       │   ├── GatewayServiceApplication.java
│       │   └── config/
│       │       └── CorsConfig.java
│       └── resources/
│           ├── application.yml
│           └── application-docker.yml
│
├── ticket-service/                  # Ticket Management
│   ├── pom.xml
│   ├── Dockerfile
│   └── src/main/
│       ├── java/com/smarthelpdesk/ticket/
│       │   ├── TicketServiceApplication.java
│       │   ├── controller/
│       │   │   └── TicketController.java
│       │   ├── service/
│       │   │   └── TicketService.java
│       │   ├── repository/
│       │   │   └── TicketRepository.java
│       │   ├── entity/
│       │   │   └── Ticket.java
│       │   ├── client/
│       │   │   └── AIServiceClient.java
│       │   ├── config/
│       │   │   ├── AppConfig.java
│       │   │   └── OpenAPIConfig.java
│       │   └── exception/
│       │       └── GlobalExceptionHandler.java
│       └── resources/
│           ├── application.yml
│           └── application-docker.yml
│
├── ai-service/                      # AI Suggestion Service
│   ├── pom.xml
│   ├── Dockerfile
│   └── src/main/
│       ├── java/com/smarthelpdesk/ai/
│       │   ├── AIServiceApplication.java
│       │   ├── controller/
│       │   │   └── AIController.java
│       │   ├── service/
│       │   │   └── AIService.java
│       │   ├── config/
│       │   │   ├── OllamaConfig.java
│       │   │   └── OpenAPIConfig.java
│       │   └── exception/
│       │       └── GlobalExceptionHandler.java
│       └── resources/
│           ├── application.yml
│           └── application-docker.yml
│
└── db/
    └── init.sql                     # Database schema
```

## 📦 Prerequisites

### For Maven Build:
- **Java 17** or higher
- **Maven 3.6+**
- **MySQL 8.0+**
- **Ollama** installed locally ([Download here](https://ollama.ai))

### For Docker Build:
- **Docker Desktop** (includes Docker Compose)

## 🚀 Running with Maven

### Step 1: Install Ollama and Pull Model

```bash
# Install Ollama from https://ollama.ai

# Pull the Llama 3.1 model
ollama pull llama3.1

# Verify Ollama is running
curl http://localhost:11434
```

### Step 2: Setup MySQL Database

```bash
# Create database
mysql -u root -p
CREATE DATABASE smarthelpdesk_db;
EXIT;

# Run init script (optional)
mysql -u root -p smarthelpdesk_db < db/init.sql
```

### Step 3: Build All Services

```bash
# Navigate to project root
cd SmartHelpdesk

# Build all modules
mvn clean install
```

### Step 4: Run Services

Open **4 separate terminals** and run:

```bash
# Terminal 1 - AI Service
cd ai-service
mvn spring-boot:run

# Terminal 2 - Ticket Service
cd ticket-service
mvn spring-boot:run

# Terminal 3 - Gateway Service
cd gateway-service
mvn spring-boot:run
```

### Step 5: Access Services

- **API Gateway**: http://localhost:8080
- **Ticket Service Swagger**: http://localhost:8081/swagger-ui.html
- **AI Service Swagger**: http://localhost:8083/swagger-ui.html

## 🐳 Running with Docker

### Step 1: Build Services

```bash
# Build all services
mvn clean package -DskipTests

# Or build each service individually
cd gateway-service && mvn clean package -DskipTests && cd ..
cd ticket-service && mvn clean package -DskipTests && cd ..
cd ai-service && mvn clean package -DskipTests && cd ..
```

### Step 2: Start All Services

```bash
# Start all services with Docker Compose
docker-compose up -d

# View logs
docker-compose logs -f

# Check status
docker-compose ps
```

### Step 3: Pull Ollama Model (First Time Only)

```bash
# Access Ollama container
docker exec -it smarthelpdesk-ollama ollama pull llama3.1

# Verify model is available
docker exec -it smarthelpdesk-ollama ollama list
```

### Step 4: Stop Services

```bash
docker-compose down

# Remove volumes (to reset database)
docker-compose down -v
```

## 📚 API Documentation

### Gateway Service Routes

| Route | Target | Description |
|-------|--------|-------------|
| `/api/tickets/**` | ticket-service:8081 | Ticket operations |
| `/api/ai/**` | ai-service:8083 | AI suggestions |

### Ticket Service Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/tickets` | Create new ticket |
| GET | `/tickets` | Get all tickets |
| GET | `/tickets/{id}` | Get ticket by ID |
| PUT | `/tickets/{id}` | Update ticket |
| DELETE | `/tickets/{id}` | Delete ticket |

### AI Service Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/ai/suggest` | Get AI suggestion |
| GET | `/ai/health` | Health check |

## 🧪 Example API Requests

### 1. Create a Ticket (via Gateway)

```bash
curl -X POST http://localhost:8080/api/tickets \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Laptop not turning on",
    "description": "When I press the power button, nothing happens",
    "priority": "HIGH"
  }'
```

**Response:**
```json
{
  "id": 1,
  "title": "Laptop not turning on",
  "description": "When I press the power button, nothing happens",
  "status": "OPEN",
  "priority": "HIGH",
  "aiSuggestedSolution": "Try these troubleshooting steps:\n1. Remove the battery and AC adapter\n2. Press and hold the power button for 30 seconds to discharge residual power\n3. Reconnect only the AC adapter (no battery)\n4. Try to power on the laptop\n5. If it works, the battery may be faulty",
  "createdAt": "2025-11-18T10:30:00",
  "updatedAt": "2025-11-18T10:30:00"
}
```

### 2. Get All Tickets

```bash
curl http://localhost:8080/api/tickets
```

### 3. Get Specific Ticket

```bash
curl http://localhost:8080/api/tickets/1
```

### 4. Update Ticket

```bash
curl -X PUT http://localhost:8080/api/tickets/1 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Laptop not turning on - RESOLVED",
    "description": "Issue resolved by replacing battery",
    "priority": "HIGH"
  }'
```

### 5. Get AI Suggestion Directly

```bash
curl -X POST http://localhost:8080/api/ai/suggest \
  -H "Content-Type: application/json" \
  -d '{
    "problemDescription": "Printer not connecting to WiFi"
  }'
```

**Response:**
```json
{
  "suggestion": "Follow these steps to connect your printer to WiFi:\n1. Ensure WiFi is enabled on the printer\n2. Access printer's network settings menu\n3. Select your WiFi network from the list\n4. Enter the WiFi password\n5. Wait for confirmation that connection is established\n6. Print a network configuration page to verify",
  "model": "llama3.1",
  "success": true
}
```

## 🤖 How AI Service Works

### Integration Flow:

1. **User creates a ticket** via POST `/api/tickets`
2. **Ticket Service** receives the request
3. **Ticket Service calls AI Service** with problem description
4. **AI Service** sends request to **Ollama** server
5. **Ollama** uses **Llama 3.1** model to generate suggestion
6. **AI Service** returns formatted suggestion
7. **Ticket Service** saves ticket with AI suggestion
8. **Response** returned to user with AI-generated solution

### Key Components:

- **ollama4j**: Java client library for Ollama
- **Local AI**: No internet required, no API keys
- **Model**: Llama 3.1 (can be changed in `application.yml`)
- **Timeout**: 120 seconds (configurable)

### Ollama Configuration:

```yaml
ollama:
  host: http://localhost:11434  # Ollama server
  model: llama3.1                # AI model
  timeout: 120                   # Request timeout in seconds
```

## 🔍 Service URLs

### Local Development:
- **Gateway**: http://localhost:8080
- **Ticket Service**: http://localhost:8081
- **AI Service**: http://localhost:8083
- **MySQL**: localhost:3306
- **Ollama**: http://localhost:11434

### Docker Environment:
- **Gateway**: http://localhost:8080
- Services communicate internally via Docker network

## 📊 Swagger Documentation

Access interactive API documentation:

- **Ticket Service**: http://localhost:8081/swagger-ui.html
- **AI Service**: http://localhost:8083/swagger-ui.html

## 🛠️ Troubleshooting

### Issue: Ollama not responding

```bash
# Check if Ollama is running
curl http://localhost:11434

# Restart Ollama service
# On Windows: Restart from system tray
# On Linux/Mac: sudo systemctl restart ollama
```

### Issue: AI suggestions timing out

Increase timeout in `ai-service/src/main/resources/application.yml`:
```yaml
ollama:
  timeout: 180  # Increase to 3 minutes
```

### Issue: MySQL connection refused

```bash
# Check MySQL is running
mysql -u root -p

# Verify credentials in application.yml
```

### Issue: Port already in use

Change ports in respective `application.yml` files or stop conflicting services.

## 📝 License

This project is created for educational purposes.

## 👥 Author

**SmartHelpdesk Team**

---

**⚡ Quick Start Command (Docker):**
```bash
mvn clean package -DskipTests && docker-compose up -d && docker exec -it smarthelpdesk-ollama ollama pull llama3.1
```

**Note**: First time setup may take 5-10 minutes to download Ollama model and initialize services.
