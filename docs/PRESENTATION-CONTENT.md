# Presentation Content

## Project

Coaching Institute Management System

## Slide 1: Title

Coaching Institute Management System

Final Year Major Project using React + Tailwind, Spring Boot, PostgreSQL, Swagger, Docker, and config-driven generation.

## Slide 2: Problem Statement

Manual handling of Coaching Institute Learners, Coaching Institute Instructors, Coaching Institute Course Batches, Coaching Institute Assessments, and Coaching Institute Fee Ledgers causes delays, duplicate entries, weak reporting, and poor tracking in the coaching institute domain.

## Slide 3: Objectives

Provide secure login, domain workflows, analytics dashboard, reports, audit history, seed data, documented APIs, and student-ready project material.

## Slide 4: Existing System

Existing work is usually managed using paper registers, spreadsheets, or disconnected tools with limited validation and reporting.

## Slide 5: Proposed System

Coaching Institute Management System centralizes Coaching Institute Learners, Coaching Institute Instructors, Coaching Institute Course Batches, Coaching Institute Assessments, and Coaching Institute Fee Ledgers in one web application with a frontend dashboard, backend REST API, and PostgreSQL storage.

## Slide 6: Technology Stack

Frontend: React + Tailwind
Backend: Spring Boot
Database: PostgreSQL
API Docs: Swagger
Runtime: Docker Compose

## Slide 7: System Architecture

Browser frontend communicates with the Spring Boot API. The API validates requests, applies authentication, stores data in PostgreSQL, and exposes Swagger documentation.

## Slide 8: Modules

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

## Slide 9: Database Design

The data model includes users, roles, audit logs, and domain collections for Coaching Institute Learners, Coaching Institute Instructors, Coaching Institute Course Batches, Coaching Institute Assessments, Coaching Institute Fee Ledgers. Key fields include Coaching Institute Learners with Coaching Institute Learner Code, Coaching Institute Learner Name, Coaching Institute Category, Education Management Owner, Coaching Institute Learner Status, Coaching Institute Roll Number, Coaching Institute Class / Batch, Coaching Institute Guardian Name; Coaching Institute Instructors with Coaching Institute Instructor Code, Coaching Institute Instructor Name, Coaching Institute Category, Education Management Owner, Coaching Institute Instructor Status, Coaching Institute Employee Number, Coaching Institute Subject, Coaching Institute Department; Coaching Institute Course Batches with Coaching Institute CourseBatch Code, Coaching Institute CourseBatch Name, Coaching Institute Category, Education Management Owner, Coaching Institute CourseBatch Status, Coaching Institute Batch Code, Coaching Institute Course Name, Coaching Institute Schedule; Coaching Institute Assessments with Coaching Institute Assessment Code, Coaching Institute Assessment Name, Coaching Institute Category, Education Management Owner, Coaching Institute Assessment Status, Coaching Institute Assessment Number, Coaching Institute Assessment Type, Coaching Institute Marks; Coaching Institute Fee Ledgers with Coaching Institute FeeLedger Code, Coaching Institute FeeLedger Name, Coaching Institute Category, Education Management Owner, Coaching Institute FeeLedger Status, Coaching Institute Receipt Number, Coaching Institute Amount, Coaching Institute Payment Status.

## Slide 10: Screenshots Placeholder

Use screenshots from docs/screenshots: login page, dashboard, management pages, reports, audit log, and Swagger.

## Slide 11: Testing

Testing includes backend build, frontend build, Docker config, migration, seed, health endpoint, Swagger endpoint, login API, CRUD smoke test, browser smoke test, screenshots, and uniqueness validation.

## Slide 12: Future Scope

- Enroll Learner: Enroll Learner for coaching institute management with clear steps, ownership, and audit-ready status updates.
- Record Attendance: Record Attendance for coaching institute management with clear steps, ownership, and audit-ready status updates.
- Publish Academic Report: Publish Academic Report for coaching institute management with clear steps, ownership, and audit-ready status updates.
- PDF/Excel export
- role-based permissions
- email/SMS notifications
- advanced analytics

## Slide 13: Conclusion

Coaching Institute Management System is major-project ready because it includes working code, workflows, analytics scope, seed data, Docker setup, validation, browser testing, screenshots, config-driven project material, and complete submission documentation.
