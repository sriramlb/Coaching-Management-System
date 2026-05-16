# Module Description

Coaching Institute Management System is divided into modules so each part of the system has a clear responsibility.

## Core Modules

- Dashboard: Shows Coaching Institute Learners, Coaching Institute Instructors, Coaching Institute Course Batches, Coaching Institute Assessments, and Coaching Institute Fee Ledgers statistics, insight panels, and domain workflow status.
- Coaching Institute Learners: Manages coaching institute learners with coaching institute learner code, coaching institute learner name, coaching institute category, education management owner, coaching institute learner status, coaching institute roll number, coaching institute class / batch, coaching institute guardian name.
- Coaching Institute Instructors: Manages coaching institute instructors with coaching institute instructor code, coaching institute instructor name, coaching institute category, education management owner, coaching institute instructor status, coaching institute employee number, coaching institute subject, coaching institute department.
- Coaching Institute Course Batches: Manages coaching institute course batches with coaching institute coursebatch code, coaching institute coursebatch name, coaching institute category, education management owner, coaching institute coursebatch status, coaching institute batch code, coaching institute course name, coaching institute schedule.
- Coaching Institute Assessments: Manages coaching institute assessments with coaching institute assessment code, coaching institute assessment name, coaching institute category, education management owner, coaching institute assessment status, coaching institute assessment number, coaching institute assessment type, coaching institute marks.
- Coaching Institute Fee Ledgers: Manages coaching institute fee ledgers with coaching institute feeledger code, coaching institute feeledger name, coaching institute category, education management owner, coaching institute feeledger status, coaching institute receipt number, coaching institute amount, coaching institute payment status.
- Enroll Learner: Supports workflow steps such as Verify Admission Details, Assign Batch, Collect Documents, Confirm Enrollment.
- Record Attendance: Supports workflow steps such as Select Batch, Mark Present Learners, Review Absentees, Save Attendance.
- Publish Academic Report: Supports workflow steps such as Collect Assessments, Calculate Result, Review Performance, Publish Report.
- Reports: Provides summary views for Coaching Institute Learners, Coaching Institute Instructors, Coaching Institute Course Batches, Coaching Institute Assessments, and Coaching Institute Fee Ledgers and configured workflows.
- Audit Trail: Tracks important actions performed in the system.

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

## Dashboard Statistics

- Total Learners
- Active Instructors
- Open Assessments
- Pending Fees

## Unique Domain Features

- Enroll Learner: Enroll Learner for coaching institute management with clear steps, ownership, and audit-ready status updates.
- Record Attendance: Record Attendance for coaching institute management with clear steps, ownership, and audit-ready status updates.
- Publish Academic Report: Publish Academic Report for coaching institute management with clear steps, ownership, and audit-ready status updates.

## Seed Data Theme

- Primary Data: domain records with code, title, description, and status
- People / Owners: staff users and administrators
- Workflows: Enroll Learner, Record Attendance, Publish Academic Report
