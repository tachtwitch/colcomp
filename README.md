# COLCOM - Ontology-Based Enrollment and Academic Planning System

A full-stack semantic web application for managing academic enrollment and planning using ontology-based knowledge representation.

## Architecture

```
┌─────────────────┐     ┌──────────────────┐     ┌─────────────┐
│   Next.js UI    │────▶│  Rust (Axum)     │────▶│  GraphDB    │
│   (Port 3000)   │     │  (Port 8080)     │     │  (Port 7200)
└─────────────────┘     └──────────────────┘     └─────────────┘
                               │
                               ▼
                        ┌──────────────┐
                        │  Colcom.rdf  │
                        │  (Ontology)  │
                        └──────────────┘
```

## Technology Stack

### Backend
- **Language:** Rust
- **Framework:** Axum (web framework)
- **RDF/OWL:** rio_api, rio_turtle, rio_xml
- **HTTP Client:** reqwest (for GraphDB communication)

### Frontend
- **Framework:** Next.js 14 (React)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Data Fetching:** SWR

### Database
- **Triplestore:** GraphDB (Ontotext)
- **Query Language:** SPARQL

## Quick Start

### Prerequisites
- Docker and Docker Compose
- Node.js 18+ (for local frontend development)
- Rust 1.70+ (for local backend development)

### Using Docker Compose (Recommended)
clear
```bash
# Start all services
docker-compose up -d

# Access the application
# Frontend: http://localhost:3000
# Backend API: http://localhost:8080
# GraphDB: http://localhost:7200

# View logs
docker-compose logs -f

# Stop all services
docker-compose down
```

### Local Development

#### 1. Start GraphDB
```bash
docker-compose up -d graphdb
```

#### 2. Start Backend
```bash
cd backend
cp .env.example .env
cargo run
```

#### 3. Start Frontend
```bash
cd frontend
npm install
npm run dev
```

## API Endpoints

### Students
- `GET /api/students` - List all students
- `POST /api/students` - Create a student
- `GET /api/students/:id` - Get student by ID
- `DELETE /api/students/:id` - Delete student

### Courses
- `GET /api/courses` - List all courses
- `POST /api/courses` - Create a course
- `GET /api/courses/:id` - Get course by ID
- `GET /api/courses/:code` - Get course by code

### Programs
- `GET /api/programs` - List all degree programs
- `POST /api/programs` - Create a program
- `GET /api/programs/:id` - Get program by ID

### Enrollments
- `GET /api/enrollments` - List all enrollments
- `POST /api/enrollments` - Create an enrollment
- `GET /api/students/:id/enrollments` - Get student's enrollments

### Query
- `POST /api/query` - Execute custom SPARQL query

## Ontology

The COLCOM ontology models:
- **Students** - Registered learners with matriculation info
- **Courses** - Academic units with credits and prerequisites
- **Degree Programs** - Structured paths to graduation
- **Requirements** - Course, credit, and skill requirements
- **Enrollments** - Student course registrations per term
- **Academic Terms** - Time-bound enrollment periods

Ontology IRI: `http://www.semanticweb.org/tachtwitch/ontologies/2026/1/COLCOM`

## Project Structure

```
ontology/
├── backend/                 # Rust backend
│   ├── src/
│   │   ├── handlers/       # HTTP request handlers
│   │   ├── models/         # Data models
│   │   ├── services/       # Business logic (ontology service)
│   │   └── main.rs         # Application entry point
│   ├── Cargo.toml
│   └── Dockerfile
├── frontend/                # Next.js frontend
│   ├── src/
│   │   ├── app/            # Next.js 14 app router pages
│   │   └── components/     # Reusable components
│   ├── package.json
│   └── Dockerfile
├── snapshot_models/         # Ontology development snapshots
├── Colcom.rdf              # Main ontology file
├── class.md                # Ontology documentation
├── docker-compose.yml      # Docker orchestration
└── README.md               # This file
```

## Development

### Adding New Ontology Classes
1. Update `Colcom.rdf` with new classes/properties
2. Add corresponding models in `backend/src/models/`
3. Implement service methods in `backend/src/services/ontology.rs`
4. Create API handlers in `backend/src/handlers/`
5. Update frontend pages as needed

### Running Testscarg
```bash
# Backend tests
cd backend
cargo test

# Frontend tests
cd frontend
npm test
```

## License

This project is part of academic research at Bells University of Technology.
