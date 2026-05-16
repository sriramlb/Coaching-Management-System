# API Documentation

The backend exposes REST APIs for Coaching Institute Management System. Swagger documentation is available at:

```txt
http://localhost:18080/api/docs
```

## Authentication

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/auth/login` | Login and receive an access token |

## Common APIs

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Check backend health |
| GET | `/api/dashboard/stats` | Fetch dashboard statistics |
| GET | `/api/reports/summary` | View report summary |
| GET | `/api/audit-log` | View audit history |

## Domain APIs

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/domain/CoachingInstituteLearner` | List Coaching Institute Learners |
| POST | `/api/domain/CoachingInstituteLearner` | Create Coaching Institute Learners entry |
| GET | `/api/domain/CoachingInstituteInstructor` | List Coaching Institute Instructors |
| POST | `/api/domain/CoachingInstituteInstructor` | Create Coaching Institute Instructors entry |
| GET | `/api/domain/CoachingInstituteCourseBatch` | List Coaching Institute Course Batches |
| POST | `/api/domain/CoachingInstituteCourseBatch` | Create Coaching Institute Course Batches entry |
| GET | `/api/domain/CoachingInstituteAssessment` | List Coaching Institute Assessments |
| POST | `/api/domain/CoachingInstituteAssessment` | Create Coaching Institute Assessments entry |
| GET | `/api/domain/CoachingInstituteFeeLedger` | List Coaching Institute Fee Ledgers |
| POST | `/api/domain/CoachingInstituteFeeLedger` | Create Coaching Institute Fee Ledgers entry |

## Demo Login

```json
{
  "email": "admin@example.com",
  "password": "Admin@123"
}
```
