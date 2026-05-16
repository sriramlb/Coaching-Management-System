# ER Diagram

This ER diagram describes the main database relationships for Coaching Institute Management System.

```mermaid
erDiagram
  USERS ||--o{ AUDIT_LOGS : performs
  USERS ||--o{ DOMAIN_ITEMS : manages
  DOMAIN_ITEMS ||--o{ AUDIT_LOGS : tracks
  USERS {
    uuid id
    string name
    string email
    string role
  }
  DOMAIN_ITEMS {
    uuid id
    string entityName
    json payload
    string status
  }
  AUDIT_LOGS {
    uuid id
    string action
    string entity
    datetime createdAt
  }
```

## Domain Mapping

The data model includes users, roles, audit logs, and domain collections for Coaching Institute Learners, Coaching Institute Instructors, Coaching Institute Course Batches, Coaching Institute Assessments, Coaching Institute Fee Ledgers. Key fields include Coaching Institute Learners with Coaching Institute Learner Code, Coaching Institute Learner Name, Coaching Institute Category, Education Management Owner, Coaching Institute Learner Status, Coaching Institute Roll Number, Coaching Institute Class / Batch, Coaching Institute Guardian Name; Coaching Institute Instructors with Coaching Institute Instructor Code, Coaching Institute Instructor Name, Coaching Institute Category, Education Management Owner, Coaching Institute Instructor Status, Coaching Institute Employee Number, Coaching Institute Subject, Coaching Institute Department; Coaching Institute Course Batches with Coaching Institute CourseBatch Code, Coaching Institute CourseBatch Name, Coaching Institute Category, Education Management Owner, Coaching Institute CourseBatch Status, Coaching Institute Batch Code, Coaching Institute Course Name, Coaching Institute Schedule; Coaching Institute Assessments with Coaching Institute Assessment Code, Coaching Institute Assessment Name, Coaching Institute Category, Education Management Owner, Coaching Institute Assessment Status, Coaching Institute Assessment Number, Coaching Institute Assessment Type, Coaching Institute Marks; Coaching Institute Fee Ledgers with Coaching Institute FeeLedger Code, Coaching Institute FeeLedger Name, Coaching Institute Category, Education Management Owner, Coaching Institute FeeLedger Status, Coaching Institute Receipt Number, Coaching Institute Amount, Coaching Institute Payment Status.

## Entity Field Summary

- Coaching Institute Learners: Coaching Institute Learner Code, Coaching Institute Learner Name, Coaching Institute Category, Education Management Owner, Coaching Institute Learner Status, Coaching Institute Roll Number, Coaching Institute Class / Batch, Coaching Institute Guardian Name
- Coaching Institute Instructors: Coaching Institute Instructor Code, Coaching Institute Instructor Name, Coaching Institute Category, Education Management Owner, Coaching Institute Instructor Status, Coaching Institute Employee Number, Coaching Institute Subject, Coaching Institute Department
- Coaching Institute Course Batches: Coaching Institute CourseBatch Code, Coaching Institute CourseBatch Name, Coaching Institute Category, Education Management Owner, Coaching Institute CourseBatch Status, Coaching Institute Batch Code, Coaching Institute Course Name, Coaching Institute Schedule
- Coaching Institute Assessments: Coaching Institute Assessment Code, Coaching Institute Assessment Name, Coaching Institute Category, Education Management Owner, Coaching Institute Assessment Status, Coaching Institute Assessment Number, Coaching Institute Assessment Type, Coaching Institute Marks
- Coaching Institute Fee Ledgers: Coaching Institute FeeLedger Code, Coaching Institute FeeLedger Name, Coaching Institute Category, Education Management Owner, Coaching Institute FeeLedger Status, Coaching Institute Receipt Number, Coaching Institute Amount, Coaching Institute Payment Status
