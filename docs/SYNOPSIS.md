# Synopsis

## Project Title

Coaching Institute Management System

## Project Category

Management

## Synopsis

Coaching Institute Management System is a web-based management system designed to help users manage Coaching Institute Learners, Coaching Institute Instructors, Coaching Institute Course Batches, Coaching Institute Assessments, and Coaching Institute Fee Ledgers through a secure dashboard, structured CRUD workflows, reports, and audit history.

The project uses the Student Project Factory management template and adapts it for the coaching institute domain. It includes domain-specific modules, sample seed data, dashboard statistics, API documentation, and demo credentials so students can run and explain the project confidently.

## Main Features

- Enroll Learner: Enroll Learner for coaching institute management with clear steps, ownership, and audit-ready status updates.
- Record Attendance: Record Attendance for coaching institute management with clear steps, ownership, and audit-ready status updates.
- Publish Academic Report: Publish Academic Report for coaching institute management with clear steps, ownership, and audit-ready status updates.

## Main Modules

- Dashboard
- Coaching Institute Learners
- Coaching Institute Instructors
- Coaching Institute Course Batches
- Coaching Institute Assessments
- Coaching Institute Fee Ledgers
- Enroll Learner
- Record Attendance
- Publish Academic Report
- Reports
- Audit Trail

## Technology Stack

- Frontend: React + Tailwind
- Backend: Spring Boot
- Database: PostgreSQL
- API Docs: Swagger
- Runtime: Docker Compose

## Domain Entities

- Coaching Institute Learners: Coaching Institute Learner Code, Coaching Institute Learner Name, Coaching Institute Category, Education Management Owner, Coaching Institute Learner Status, Coaching Institute Roll Number, Coaching Institute Class / Batch, Coaching Institute Guardian Name
- Coaching Institute Instructors: Coaching Institute Instructor Code, Coaching Institute Instructor Name, Coaching Institute Category, Education Management Owner, Coaching Institute Instructor Status, Coaching Institute Employee Number, Coaching Institute Subject, Coaching Institute Department
- Coaching Institute Course Batches: Coaching Institute CourseBatch Code, Coaching Institute CourseBatch Name, Coaching Institute Category, Education Management Owner, Coaching Institute CourseBatch Status, Coaching Institute Batch Code, Coaching Institute Course Name, Coaching Institute Schedule
- Coaching Institute Assessments: Coaching Institute Assessment Code, Coaching Institute Assessment Name, Coaching Institute Category, Education Management Owner, Coaching Institute Assessment Status, Coaching Institute Assessment Number, Coaching Institute Assessment Type, Coaching Institute Marks
- Coaching Institute Fee Ledgers: Coaching Institute FeeLedger Code, Coaching Institute FeeLedger Name, Coaching Institute Category, Education Management Owner, Coaching Institute FeeLedger Status, Coaching Institute Receipt Number, Coaching Institute Amount, Coaching Institute Payment Status

## Domain Workflows

- Enroll Learner: Verify Admission Details -> Assign Batch -> Collect Documents -> Confirm Enrollment
- Record Attendance: Select Batch -> Mark Present Learners -> Review Absentees -> Save Attendance
- Publish Academic Report: Collect Assessments -> Calculate Result -> Review Performance -> Publish Report

## Demo Access

```txt
Email: admin@example.com
Password: Admin@123
```
