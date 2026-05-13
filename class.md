# 🧠 Ontology Model Breakdown  
*Core classes, properties, and constraints for your enrollment & academic planning system*

> “This isn’t a database schema—it’s a **formal theory of academic progression**.”

---

## 🏛️ Core Classes (OWL:Class)

### 1. `Student`
- Represents a learner
- **Datatype Properties**:  
  - `hasStudentID` (string)  
  - `hasName` (string)  
  - `currentCreditTotal` (integer)  

### 2. `Course`
- A teachable unit with credits
- **Datatype Properties**:  
  - `hasCourseCode` (e.g., `"CS101"`)  
  - `hasTitle` (string)  
  - `hasCreditValue` (integer ≥ 1)  
  - `offeredInTerm` (enum: Fall, Spring, Summer)  

### 3. `DegreeProgram`
- A structured path to graduation (e.g., BSc Computer Science)
- **Datatype Properties**:  
  - `hasProgramName` (string)  
  - `totalCreditsRequired` (integer)  

### 4. `Requirement`
- A condition that must be satisfied
- Subclasses:  
  - `CourseRequirement` (e.g., “Must take CS101”)  
  - `CreditRequirement` (e.g., “40 credits in CS”)  
  - `SkillRequirement` (e.g., “Proficiency in Python”)  

### 5. `AcademicTerm`
- A time-bound enrollment period
- **Datatype Properties**:  
  - `hasTermID` (e.g., `"2026-Fall"`)  
  - `startDate`, `endDate` (xsd:date)  

### 6. `EnrollmentRecord`
- A student’s registration in a course during a term
- **Datatype Properties**:  
  - `enrollmentStatus` (enum: Enrolled, Completed, Dropped)  

---

## 🔗 Object Properties (OWL:ObjectProperty)

| Property | Domain → Range | Meaning |
|--------|----------------|--------|
| `enrolledIn` | `Student` → `Course` | Student is taking this course |
| `belongsToProgram` | `Course` → `DegreeProgram` | Course counts toward this degree |
| `hasPrerequisite` | `Course` → `Course` | Must complete target before enrolling |
| `fulfills` | `Course` → `Requirement` | This course satisfies the requirement |
| `hasRequirement` | `DegreeProgram` → `Requirement` | Program mandates this condition |
| `registeredForTerm` | `EnrollmentRecord` → `AcademicTerm` | Links enrollment to a specific term |
| `hasCompleted` | `Student` → `Course` | Student passed this course |

---

## 📏 Datatype Properties (OWL:DatatypeProperty)

| Property | Domain | Range | Constraint |
|--------|--------|-------|-----------|
| `hasCreditValue` | `Course` | xsd:integer | ≥ 1 |
| `totalCreditsRequired` | `DegreeProgram` | xsd:integer | ≥ 120 (typical) |
| `currentCreditTotal` | `Student` | xsd:integer | ≥ 0 |
| `hasCourseCode` | `Course` | xsd:string | Pattern: `[A-Z]{2,4}[0-9]{3}` |

---

## ⚖️ Key Constraints (SHACL Shapes)

### 1. **Prerequisite Integrity**
> “A prerequisite must be a valid course.”
```turtle
:PrereqShape
  a sh:NodeShape ;
  sh:targetClass :Course ;
  sh:property [
    sh:path :hasPrerequisite ;
    sh:class :Course ;
    sh:minCount 0 ;
    sh:maxCount 5 ;  # reasonable limit
  ] .