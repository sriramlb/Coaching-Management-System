export const projectConfig: any = {
  "projectName": "coaching-institute-management-system",
  "displayName": "Coaching Institute Management",
  "shortDescription": "Coaching Institute Management for education management workflows, dashboard tracking, domain records, reports, and audit history.",
  "longDescription": "A student-ready coaching institute management generated from the management template with domain modules, seed data, reports, Swagger docs, Docker support, screenshots, viva questions, PPT content, and submission documentation.",
  "targetUsers": [
    "Academic Admin",
    "Teacher",
    "Student Coordinator",
    "Account Clerk"
  ],
  "useCases": [
    "Manage coaching institute learners for Coaching Institute Management",
    "Track coaching institute instructors and operational ownership",
    "Run enroll learner workflow",
    "Generate coaching institute reports and audit history"
  ],
  "projectCategory": "web",
  "projectCategoryName": "Web Application",
  "category": "Management",
  "layoutVariant": "sidebar-ops",
  "visualIdentity": {
    "icon": "GraduationCap",
    "heroTitle": "Coaching Institute Management Workspace",
    "heroSubtitle": "Coaching Institute Management workspace for coaching institute learners, coaching institute instructors, coaching institute course batches, coaching institute assessments, guided workflows, reports, and audit history.",
    "vectorTitle": "Coaching Institute Management vector dashboard",
    "vectorMotifs": [
      "Coaching Institute Learners",
      "Coaching Institute Instructors",
      "Coaching Institute Course Batches",
      "Coaching Institute Assessments",
      "Coaching Institute Fee Ledgers"
    ],
    "badge": "Academic Major Project",
    "vectorStyle": "education-vector"
  },
  "sidebarGroups": [
    {
      "group": "Academic Operations",
      "items": [
        {
          "label": "Dashboard",
          "icon": "GraduationCap",
          "route": "/dashboard",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 1
        },
        {
          "label": "Coaching Institute Learners",
          "icon": "UsersRound",
          "route": "/coaching-institute-learners",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 2
        },
        {
          "label": "Coaching Institute Instructors",
          "icon": "UserRoundCheck",
          "route": "/coaching-institute-instructors",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 3
        },
        {
          "label": "Coaching Institute Course Batches",
          "icon": "BookOpen",
          "route": "/coaching-institute-course-batches",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 4
        },
        {
          "label": "Coaching Institute Assessments",
          "icon": "ClipboardCheck",
          "route": "/coaching-institute-assessments",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 5
        },
        {
          "label": "Coaching Institute Fee Ledgers",
          "icon": "Receipt",
          "route": "/coaching-institute-fee-ledgers",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 6
        },
        {
          "label": "Enroll Learner",
          "icon": "ClipboardCheck",
          "route": "/coaching-institute-workflows/enroll-learner",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 7
        },
        {
          "label": "Record Attendance",
          "icon": "ClipboardCheck",
          "route": "/coaching-institute-workflows/record-attendance",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 8
        },
        {
          "label": "Publish Academic Report",
          "icon": "ClipboardCheck",
          "route": "/coaching-institute-workflows/publish-academic-report",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 9
        },
        {
          "label": "Reports",
          "icon": "FileBarChart",
          "route": "/reports",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 10
        },
        {
          "label": "Audit Trail",
          "icon": "History",
          "route": "/audit-logs",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 11
        }
      ]
    }
  ],
  "entities": [
    {
      "name": "CoachingInstituteLearner",
      "plural": "Coaching Institute Learners",
      "route": "/coaching-institute-learners",
      "icon": "UsersRound",
      "fields": [
        {
          "name": "learnerCode",
          "label": "Coaching Institute Learner Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Coaching Institute Learner Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Coaching Institute Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Coaching Institute Learner Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "rollNo",
          "label": "Coaching Institute Roll Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "className",
          "label": "Coaching Institute Class / Batch",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "guardianName",
          "label": "Coaching Institute Guardian Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Coaching Institute Learners",
        "createAction": "Add Coaching Institute Learner",
        "intro": "Coaching Institute Management uses coaching institute learners to handle coaching institute operations with domain-specific tracking.",
        "searchPlaceholder": "Search coaching institute learners by code, name, category, owner, or status...",
        "emptyState": "No coaching institute learners have been added yet.",
        "successMessage": "Coaching Institute Learner saved successfully.",
        "validationMessage": "Please enter valid coaching institute learners details."
      },
      "seed": [
        {
          "learnerCode": "CIL-2026-0001",
          "name": "Aarav Sharma",
          "category": "Coaching Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "rollNo": "CIL-2026-0001",
          "className": "Class 8-A",
          "guardianName": "Aarav Sharma",
          "title": "Coaching Institute Semester Enrollment File"
        },
        {
          "learnerCode": "CIL-2026-0002",
          "name": "Diya Patel",
          "category": "Coaching Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "rollNo": "CIL-2026-0002",
          "className": "Class 9-B",
          "guardianName": "Diya Patel",
          "title": "Coaching Institute Scholarship Review List"
        },
        {
          "learnerCode": "CIL-2026-0003",
          "name": "Rohan Mehta",
          "category": "Coaching Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "rollNo": "CIL-2026-0003",
          "className": "Batch 2026",
          "guardianName": "Rohan Mehta",
          "title": "Coaching Institute Certificate Issue Queue"
        },
        {
          "learnerCode": "CIL-2026-0004",
          "name": "Ananya Rao",
          "category": "Coaching Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "rollNo": "CIL-2026-0004",
          "className": "Grade 10-C",
          "guardianName": "Ananya Rao",
          "title": "Coaching Institute Class 10 Science Batch"
        },
        {
          "learnerCode": "CIL-2026-0005",
          "name": "Kabir Singh",
          "category": "Coaching Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "rollNo": "CIL-2026-0005",
          "className": "Class 8-A",
          "guardianName": "Kabir Singh",
          "title": "Coaching Institute Semester Enrollment File"
        },
        {
          "learnerCode": "CIL-2026-0006",
          "name": "Isha Nair",
          "category": "Coaching Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "rollNo": "CIL-2026-0006",
          "className": "Class 9-B",
          "guardianName": "Isha Nair",
          "title": "Coaching Institute Scholarship Review List"
        },
        {
          "learnerCode": "CIL-2026-0007",
          "name": "Arjun Verma",
          "category": "Coaching Review",
          "ownerName": "Arjun Verma",
          "status": "Active",
          "rollNo": "CIL-2026-0007",
          "className": "Batch 2026",
          "guardianName": "Arjun Verma",
          "title": "Coaching Institute Certificate Issue Queue"
        },
        {
          "learnerCode": "CIL-2026-0008",
          "name": "Meera Iyer",
          "category": "Coaching Support",
          "ownerName": "Meera Iyer",
          "status": "Pending Review",
          "rollNo": "CIL-2026-0008",
          "className": "Grade 10-C",
          "guardianName": "Meera Iyer",
          "title": "Coaching Institute Class 10 Science Batch"
        },
        {
          "learnerCode": "CIL-2026-0009",
          "name": "Vivaan Joshi",
          "category": "Coaching Operations",
          "ownerName": "Vivaan Joshi",
          "status": "Approved",
          "rollNo": "CIL-2026-0009",
          "className": "Class 8-A",
          "guardianName": "Vivaan Joshi",
          "title": "Coaching Institute Semester Enrollment File"
        },
        {
          "learnerCode": "CIL-2026-0010",
          "name": "Sara Khan",
          "category": "Coaching Service",
          "ownerName": "Sara Khan",
          "status": "In Progress",
          "rollNo": "CIL-2026-0010",
          "className": "Class 9-B",
          "guardianName": "Sara Khan",
          "title": "Coaching Institute Scholarship Review List"
        }
      ]
    },
    {
      "name": "CoachingInstituteInstructor",
      "plural": "Coaching Institute Instructors",
      "route": "/coaching-institute-instructors",
      "icon": "UserRoundCheck",
      "fields": [
        {
          "name": "instructorCode",
          "label": "Coaching Institute Instructor Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Coaching Institute Instructor Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Coaching Institute Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Coaching Institute Instructor Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "employeeNo",
          "label": "Coaching Institute Employee Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "subject",
          "label": "Coaching Institute Subject",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "department",
          "label": "Coaching Institute Department",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "relationships": [],
      "page": {
        "title": "Coaching Institute Instructors",
        "createAction": "Manage Coaching Institute Instructor",
        "intro": "Coaching Institute Management uses coaching institute instructors to handle coaching institute operations with domain-specific tracking.",
        "searchPlaceholder": "Search coaching institute instructors by code, name, category, owner, or status...",
        "emptyState": "No coaching institute instructors have been added yet.",
        "successMessage": "Coaching Institute Instructor saved successfully.",
        "validationMessage": "Please enter valid coaching institute instructors details."
      },
      "seed": [
        {
          "instructorCode": "CII-2026-0001",
          "name": "Aarav Sharma",
          "category": "Coaching Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "employeeNo": "CII-2026-0001",
          "subject": "Northstar Operations Coaching Institute Instructor",
          "department": "Coaching Operations",
          "title": "Coaching Institute Semester Enrollment File"
        },
        {
          "instructorCode": "CII-2026-0002",
          "name": "Diya Patel",
          "category": "Coaching Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "employeeNo": "CII-2026-0002",
          "subject": "Greenfield Services Coaching Institute Instructor",
          "department": "Coaching Service",
          "title": "Coaching Institute Scholarship Review List"
        },
        {
          "instructorCode": "CII-2026-0003",
          "name": "Rohan Mehta",
          "category": "Coaching Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "employeeNo": "CII-2026-0003",
          "subject": "BluePeak Solutions Coaching Institute Instructor",
          "department": "Coaching Review",
          "title": "Coaching Institute Certificate Issue Queue"
        },
        {
          "instructorCode": "CII-2026-0004",
          "name": "Ananya Rao",
          "category": "Coaching Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "employeeNo": "CII-2026-0004",
          "subject": "MetroCare Group Coaching Institute Instructor",
          "department": "Coaching Support",
          "title": "Coaching Institute Class 10 Science Batch"
        },
        {
          "instructorCode": "CII-2026-0005",
          "name": "Kabir Singh",
          "category": "Coaching Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "employeeNo": "CII-2026-0005",
          "subject": "Sunrise Associates Coaching Institute Instructor",
          "department": "Coaching Operations",
          "title": "Coaching Institute Semester Enrollment File"
        },
        {
          "instructorCode": "CII-2026-0006",
          "name": "Isha Nair",
          "category": "Coaching Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "employeeNo": "CII-2026-0006",
          "subject": "Vertex Admin Office Coaching Institute Instructor",
          "department": "Coaching Service",
          "title": "Coaching Institute Scholarship Review List"
        }
      ]
    },
    {
      "name": "CoachingInstituteCourseBatch",
      "plural": "Coaching Institute Course Batches",
      "route": "/coaching-institute-course-batches",
      "icon": "BookOpen",
      "fields": [
        {
          "name": "courseBatchCode",
          "label": "Coaching Institute CourseBatch Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Coaching Institute CourseBatch Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Coaching Institute Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Coaching Institute CourseBatch Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "batchCode",
          "label": "Coaching Institute Batch Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "courseName",
          "label": "Coaching Institute Course Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "schedule",
          "label": "Coaching Institute Schedule",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Coaching Institute Course Batches",
        "createAction": "Manage Coaching Institute CourseBatch",
        "intro": "Coaching Institute Management uses coaching institute course batches to handle coaching institute operations with domain-specific tracking.",
        "searchPlaceholder": "Search coaching institute course batches by code, name, category, owner, or status...",
        "emptyState": "No coaching institute course batches have been added yet.",
        "successMessage": "Coaching Institute Course Batch saved successfully.",
        "validationMessage": "Please enter valid coaching institute course batches details."
      },
      "seed": [
        {
          "courseBatchCode": "CICB-2026-0001",
          "name": "Class 8-A",
          "category": "Coaching Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "batchCode": "CICB-2026-0001",
          "courseName": "Aarav Sharma",
          "schedule": "Northstar Operations Coaching Institute Course Batche 1",
          "title": "Coaching Institute Semester Enrollment File"
        },
        {
          "courseBatchCode": "CICB-2026-0002",
          "name": "Class 9-B",
          "category": "Coaching Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "batchCode": "CICB-2026-0002",
          "courseName": "Diya Patel",
          "schedule": "Greenfield Services Coaching Institute Course Batche 2",
          "title": "Coaching Institute Scholarship Review List"
        },
        {
          "courseBatchCode": "CICB-2026-0003",
          "name": "Batch 2026",
          "category": "Coaching Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "batchCode": "CICB-2026-0003",
          "courseName": "Rohan Mehta",
          "schedule": "BluePeak Solutions Coaching Institute Course Batche 3",
          "title": "Coaching Institute Certificate Issue Queue"
        },
        {
          "courseBatchCode": "CICB-2026-0004",
          "name": "Grade 10-C",
          "category": "Coaching Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "batchCode": "CICB-2026-0004",
          "courseName": "Ananya Rao",
          "schedule": "MetroCare Group Coaching Institute Course Batche 4",
          "title": "Coaching Institute Class 10 Science Batch"
        },
        {
          "courseBatchCode": "CICB-2026-0005",
          "name": "Class 8-A",
          "category": "Coaching Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "batchCode": "CICB-2026-0005",
          "courseName": "Kabir Singh",
          "schedule": "Sunrise Associates Coaching Institute Course Batche 5",
          "title": "Coaching Institute Semester Enrollment File"
        },
        {
          "courseBatchCode": "CICB-2026-0006",
          "name": "Class 9-B",
          "category": "Coaching Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "batchCode": "CICB-2026-0006",
          "courseName": "Isha Nair",
          "schedule": "Vertex Admin Office Coaching Institute Course Batche 6",
          "title": "Coaching Institute Scholarship Review List"
        }
      ]
    },
    {
      "name": "CoachingInstituteAssessment",
      "plural": "Coaching Institute Assessments",
      "route": "/coaching-institute-assessments",
      "icon": "ClipboardCheck",
      "fields": [
        {
          "name": "assessmentCode",
          "label": "Coaching Institute Assessment Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Coaching Institute Assessment Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Coaching Institute Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Coaching Institute Assessment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "assessmentNo",
          "label": "Coaching Institute Assessment Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "assessmentType",
          "label": "Coaching Institute Assessment Type",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "marks",
          "label": "Coaching Institute Marks",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Coaching Institute Assessments",
        "createAction": "Manage Coaching Institute Assessment",
        "intro": "Coaching Institute Management uses coaching institute assessments to handle coaching institute operations with domain-specific tracking.",
        "searchPlaceholder": "Search coaching institute assessments by code, name, category, owner, or status...",
        "emptyState": "No coaching institute assessments have been added yet.",
        "successMessage": "Coaching Institute Assessment saved successfully.",
        "validationMessage": "Please enter valid coaching institute assessments details."
      },
      "seed": [
        {
          "assessmentCode": "CIA-2026-0001",
          "name": "Aarav Sharma",
          "category": "Coaching Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "assessmentNo": "CIA-2026-0001",
          "assessmentType": "Coaching Operations",
          "marks": "Northstar Operations Coaching Institute Assessment 1",
          "title": "Coaching Institute Semester Enrollment File"
        },
        {
          "assessmentCode": "CIA-2026-0002",
          "name": "Diya Patel",
          "category": "Coaching Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "assessmentNo": "CIA-2026-0002",
          "assessmentType": "Coaching Service",
          "marks": "Greenfield Services Coaching Institute Assessment 2",
          "title": "Coaching Institute Scholarship Review List"
        },
        {
          "assessmentCode": "CIA-2026-0003",
          "name": "Rohan Mehta",
          "category": "Coaching Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "assessmentNo": "CIA-2026-0003",
          "assessmentType": "Coaching Review",
          "marks": "BluePeak Solutions Coaching Institute Assessment 3",
          "title": "Coaching Institute Certificate Issue Queue"
        },
        {
          "assessmentCode": "CIA-2026-0004",
          "name": "Ananya Rao",
          "category": "Coaching Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "assessmentNo": "CIA-2026-0004",
          "assessmentType": "Coaching Support",
          "marks": "MetroCare Group Coaching Institute Assessment 4",
          "title": "Coaching Institute Class 10 Science Batch"
        },
        {
          "assessmentCode": "CIA-2026-0005",
          "name": "Kabir Singh",
          "category": "Coaching Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "assessmentNo": "CIA-2026-0005",
          "assessmentType": "Coaching Operations",
          "marks": "Sunrise Associates Coaching Institute Assessment 5",
          "title": "Coaching Institute Semester Enrollment File"
        },
        {
          "assessmentCode": "CIA-2026-0006",
          "name": "Isha Nair",
          "category": "Coaching Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "assessmentNo": "CIA-2026-0006",
          "assessmentType": "Coaching Service",
          "marks": "Vertex Admin Office Coaching Institute Assessment 6",
          "title": "Coaching Institute Scholarship Review List"
        }
      ]
    },
    {
      "name": "CoachingInstituteFeeLedger",
      "plural": "Coaching Institute Fee Ledgers",
      "route": "/coaching-institute-fee-ledgers",
      "icon": "Receipt",
      "fields": [
        {
          "name": "feeLedgerCode",
          "label": "Coaching Institute FeeLedger Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Coaching Institute FeeLedger Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Coaching Institute Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Coaching Institute FeeLedger Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "receiptNo",
          "label": "Coaching Institute Receipt Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "amount",
          "label": "Coaching Institute Amount",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "paymentStatus",
          "label": "Coaching Institute Payment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "relationships": [],
      "page": {
        "title": "Coaching Institute Fee Ledgers",
        "createAction": "Manage Coaching Institute FeeLedger",
        "intro": "Coaching Institute Management uses coaching institute fee ledgers to handle coaching institute operations with domain-specific tracking.",
        "searchPlaceholder": "Search coaching institute fee ledgers by code, name, category, owner, or status...",
        "emptyState": "No coaching institute fee ledgers have been added yet.",
        "successMessage": "Coaching Institute Fee Ledger saved successfully.",
        "validationMessage": "Please enter valid coaching institute fee ledgers details."
      },
      "seed": [
        {
          "feeLedgerCode": "CIFL-2026-0001",
          "name": "Aarav Sharma",
          "category": "Coaching Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "receiptNo": "CIFL-2026-0001",
          "amount": 1250,
          "paymentStatus": "Active",
          "title": "Coaching Institute Semester Enrollment File"
        },
        {
          "feeLedgerCode": "CIFL-2026-0002",
          "name": "Diya Patel",
          "category": "Coaching Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "receiptNo": "CIFL-2026-0002",
          "amount": 2500,
          "paymentStatus": "Pending Review",
          "title": "Coaching Institute Scholarship Review List"
        },
        {
          "feeLedgerCode": "CIFL-2026-0003",
          "name": "Rohan Mehta",
          "category": "Coaching Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "receiptNo": "CIFL-2026-0003",
          "amount": 3750,
          "paymentStatus": "Approved",
          "title": "Coaching Institute Certificate Issue Queue"
        },
        {
          "feeLedgerCode": "CIFL-2026-0004",
          "name": "Ananya Rao",
          "category": "Coaching Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "receiptNo": "CIFL-2026-0004",
          "amount": 5000,
          "paymentStatus": "In Progress",
          "title": "Coaching Institute Class 10 Science Batch"
        },
        {
          "feeLedgerCode": "CIFL-2026-0005",
          "name": "Kabir Singh",
          "category": "Coaching Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "receiptNo": "CIFL-2026-0005",
          "amount": 6250,
          "paymentStatus": "Closed",
          "title": "Coaching Institute Semester Enrollment File"
        },
        {
          "feeLedgerCode": "CIFL-2026-0006",
          "name": "Isha Nair",
          "category": "Coaching Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "receiptNo": "CIFL-2026-0006",
          "amount": 7500,
          "paymentStatus": "Escalated",
          "title": "Coaching Institute Scholarship Review List"
        }
      ]
    }
  ],
  "workflows": [
    {
      "name": "EnrollLearner",
      "label": "Enroll Learner",
      "description": "Enroll Learner for coaching institute management with clear steps, ownership, and audit-ready status updates.",
      "route": "/coaching-institute-workflows/enroll-learner",
      "steps": [
        "Verify Admission Details",
        "Assign Batch",
        "Collect Documents",
        "Confirm Enrollment"
      ],
      "actions": [
        "Verify Admission Details",
        "Assign Batch",
        "Collect Documents",
        "Confirm Enrollment"
      ],
      "serviceMethod": "enrollLearner",
      "pluginHook": "generateWorkflowActions"
    },
    {
      "name": "RecordAttendance",
      "label": "Record Attendance",
      "description": "Record Attendance for coaching institute management with clear steps, ownership, and audit-ready status updates.",
      "route": "/coaching-institute-workflows/record-attendance",
      "steps": [
        "Select Batch",
        "Mark Present Learners",
        "Review Absentees",
        "Save Attendance"
      ],
      "actions": [
        "Select Batch",
        "Mark Present Learners",
        "Review Absentees",
        "Save Attendance"
      ],
      "serviceMethod": "recordAttendance",
      "pluginHook": "generateWorkflowActions"
    },
    {
      "name": "PublishAcademicReport",
      "label": "Publish Academic Report",
      "description": "Publish Academic Report for coaching institute management with clear steps, ownership, and audit-ready status updates.",
      "route": "/coaching-institute-workflows/publish-academic-report",
      "steps": [
        "Collect Assessments",
        "Calculate Result",
        "Review Performance",
        "Publish Report"
      ],
      "actions": [
        "Collect Assessments",
        "Calculate Result",
        "Review Performance",
        "Publish Report"
      ],
      "serviceMethod": "publishAcademicReport",
      "pluginHook": "generateWorkflowActions"
    }
  ],
  "pluginHooks": [
    "beforeCreateEntity",
    "afterCreateEntity",
    "calculateDerivedFields",
    "generateWorkflowActions",
    "seedDomainData"
  ],
  "theme": {
    "accent": "education-coaching-institute",
    "sidebarTitle": "Coaching Institute Management for education management workflows, dashboard tracking, domain records, reports, and audit history."
  },
  "themeConfig": {
    "projectName": "coaching-institute-management",
    "displayName": "Coaching Institute Management",
    "domain": "education",
    "designTemplateId": "education-sidebar-ops",
    "designTemplateName": "Coaching Institute Management Sidebar Ops",
    "style": "education-major-project",
    "styleDescription": "Coaching Institute Management layout with education-vector visuals and domain-specific controls.",
    "colors": {
      "primary": "#2563eb",
      "accent": "#f59e0b",
      "background": "#f8fafc",
      "surface": "#ffffff",
      "muted": "#dbeafe",
      "text": "#111827"
    },
    "radius": "10px",
    "density": "comfortable",
    "vector": "education-vector",
    "vectorFamily": "education-coaching-institute",
    "illustration": {
      "title": "Coaching Institute Management visual",
      "motifs": [
        "Coaching Institute Learners",
        "Coaching Institute Instructors",
        "Coaching Institute Course Batches",
        "Coaching Institute Assessments"
      ]
    },
    "sidebarVariant": "sidebar-ops",
    "cardStyle": "insight-panel",
    "layout": {
      "variant": "sidebar-ops"
    }
  },
  "dashboardTitle": "Coaching Institute Management Command Center",
  "dashboardIntro": "Coaching Institute Management shows coaching institute learners, coaching institute instructors, coaching institute course batches, coaching institute assessments, workflows, alerts, and reports.",
  "workflowPanelTitle": "Coaching Institute Management Workflow Board",
  "tableSearchPlaceholder": "Search coaching institute learners, coaching institute instructors, coaching institute course batches...",
  "emptyState": "No coaching institute learners found for this filter.",
  "navigationLabels": [
    {
      "to": "/dashboard",
      "label": "Dashboard",
      "icon": "GraduationCap",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/coaching-institute-learners",
      "label": "Coaching Institute Learners",
      "icon": "UsersRound",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/coaching-institute-instructors",
      "label": "Coaching Institute Instructors",
      "icon": "UserRoundCheck",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/coaching-institute-course-batches",
      "label": "Coaching Institute Course Batches",
      "icon": "BookOpen",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/coaching-institute-assessments",
      "label": "Coaching Institute Assessments",
      "icon": "ClipboardCheck",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/coaching-institute-fee-ledgers",
      "label": "Coaching Institute Fee Ledgers",
      "icon": "Receipt",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/coaching-institute-workflows/enroll-learner",
      "label": "Enroll Learner",
      "icon": "ClipboardCheck",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/coaching-institute-workflows/record-attendance",
      "label": "Record Attendance",
      "icon": "ClipboardCheck",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/coaching-institute-workflows/publish-academic-report",
      "label": "Publish Academic Report",
      "icon": "ClipboardCheck",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/reports",
      "label": "Reports",
      "icon": "FileBarChart",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/audit-logs",
      "label": "Audit Trail",
      "icon": "History",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    }
  ],
  "dashboardCards": [
    {
      "key": "domain:CoachingInstituteLearner",
      "title": "Total Learners",
      "helper": "count metric from CoachingInstituteLearner",
      "sourceEntity": "CoachingInstituteLearner",
      "metric": "count",
      "value": "28"
    },
    {
      "key": "domain:CoachingInstituteInstructor",
      "title": "Active Instructors",
      "helper": "pendingCount metric from CoachingInstituteInstructor",
      "sourceEntity": "CoachingInstituteInstructor",
      "metric": "pendingCount",
      "value": "39"
    },
    {
      "key": "domain:CoachingInstituteCourseBatch",
      "title": "Open Assessments",
      "helper": "sumValue metric from CoachingInstituteCourseBatch",
      "sourceEntity": "CoachingInstituteCourseBatch",
      "metric": "sumValue",
      "value": "17"
    },
    {
      "key": "domain:CoachingInstituteAssessment",
      "title": "Pending Fees",
      "helper": "todayCount metric from CoachingInstituteAssessment",
      "sourceEntity": "CoachingInstituteAssessment",
      "metric": "todayCount",
      "value": "39"
    }
  ],
  "domainModules": [
    {
      "title": "Coaching Institute Learners",
      "description": "Coaching Institute Learners module with Coaching Institute Learner Code, Coaching Institute Learner Name, Coaching Institute Category, Education Management Owner.",
      "metric": "28",
      "tone": "blue"
    },
    {
      "title": "Coaching Institute Instructors",
      "description": "Coaching Institute Instructors module with Coaching Institute Instructor Code, Coaching Institute Instructor Name, Coaching Institute Category, Education Management Owner.",
      "metric": "10",
      "tone": "emerald"
    },
    {
      "title": "Coaching Institute Course Batches",
      "description": "Coaching Institute Course Batches module with Coaching Institute CourseBatch Code, Coaching Institute CourseBatch Name, Coaching Institute Category, Education Management Owner.",
      "metric": "10",
      "tone": "amber"
    },
    {
      "title": "Coaching Institute Assessments",
      "description": "Coaching Institute Assessments module with Coaching Institute Assessment Code, Coaching Institute Assessment Name, Coaching Institute Category, Education Management Owner.",
      "metric": "15",
      "tone": "rose"
    },
    {
      "title": "Coaching Institute Fee Ledgers",
      "description": "Coaching Institute Fee Ledgers module with Coaching Institute FeeLedger Code, Coaching Institute FeeLedger Name, Coaching Institute Category, Education Management Owner.",
      "metric": "24",
      "tone": "violet"
    }
  ],
  "workflowSteps": [
    "Verify Admission Details",
    "Assign Batch",
    "Collect Documents",
    "Confirm Enrollment"
  ],
  "quickActions": [
    "Enroll Learner",
    "Record Attendance",
    "Publish Academic Report"
  ],
  "insightPanels": [
    {
      "title": "Enroll Learner",
      "value": "10",
      "description": "Enroll Learner for coaching institute management with clear steps, ownership, and audit-ready status updates."
    },
    {
      "title": "Record Attendance",
      "value": "10",
      "description": "Record Attendance for coaching institute management with clear steps, ownership, and audit-ready status updates."
    },
    {
      "title": "Publish Academic Report",
      "value": "23",
      "description": "Publish Academic Report for coaching institute management with clear steps, ownership, and audit-ready status updates."
    }
  ],
  "formSchema": [
    {
      "name": "learnerCode",
      "label": "Coaching Institute Learner Code",
      "type": "string",
      "required": true,
      "table": true,
      "form": true,
      "unique": true
    },
    {
      "name": "name",
      "label": "Coaching Institute Learner Name",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "category",
      "label": "Coaching Institute Category",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "ownerName",
      "label": "Education Management Owner",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "status",
      "label": "Coaching Institute Learner Status",
      "type": "select",
      "required": true,
      "table": true,
      "form": true,
      "options": [
        "Active",
        "Pending Review",
        "Approved",
        "Closed"
      ]
    },
    {
      "name": "rollNo",
      "label": "Coaching Institute Roll Number",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "className",
      "label": "Coaching Institute Class / Batch",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "guardianName",
      "label": "Coaching Institute Guardian Name",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    }
  ],
  "recordPage": {
    "entityName": "CoachingInstituteLearner",
    "title": "Coaching Institute Learners",
    "route": "/coaching-institute-learners",
    "createAction": "Add Coaching Institute Learner",
    "intro": "Coaching Institute Management uses coaching institute learners to handle coaching institute operations with domain-specific tracking.",
    "searchPlaceholder": "Search coaching institute learners by code, name, category, owner, or status...",
    "emptyState": "No coaching institute learners have been added yet.",
    "fields": [
      {
        "name": "learnerCode",
        "label": "Coaching Institute Learner Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true,
        "unique": true
      },
      {
        "name": "name",
        "label": "Coaching Institute Learner Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "category",
        "label": "Coaching Institute Category",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "ownerName",
        "label": "Education Management Owner",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "status",
        "label": "Coaching Institute Learner Status",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending Review",
          "Approved",
          "Closed"
        ]
      },
      {
        "name": "rollNo",
        "label": "Coaching Institute Roll Number",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "className",
        "label": "Coaching Institute Class / Batch",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "guardianName",
        "label": "Coaching Institute Guardian Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      }
    ],
    "columns": [
      {
        "key": "learnerCode",
        "label": "Coaching Institute Learner Code"
      },
      {
        "key": "name",
        "label": "Coaching Institute Learner Name"
      },
      {
        "key": "category",
        "label": "Coaching Institute Category"
      },
      {
        "key": "ownerName",
        "label": "Education Management Owner"
      },
      {
        "key": "status",
        "label": "Coaching Institute Learner Status"
      },
      {
        "key": "rollNo",
        "label": "Coaching Institute Roll Number"
      },
      {
        "key": "className",
        "label": "Coaching Institute Class / Batch"
      },
      {
        "key": "guardianName",
        "label": "Coaching Institute Guardian Name"
      }
    ]
  },
  "transactionPage": {
    "entityName": "CoachingInstituteInstructor",
    "title": "Coaching Institute Instructors",
    "route": "/coaching-institute-instructors",
    "createAction": "Manage Coaching Institute Instructor",
    "intro": "Coaching Institute Management uses coaching institute instructors to handle coaching institute operations with domain-specific tracking.",
    "searchPlaceholder": "Search coaching institute instructors by code, name, category, owner, or status...",
    "emptyState": "No coaching institute instructors have been added yet.",
    "fields": [
      {
        "name": "instructorCode",
        "label": "Coaching Institute Instructor Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true,
        "unique": true
      },
      {
        "name": "name",
        "label": "Coaching Institute Instructor Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "category",
        "label": "Coaching Institute Category",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "ownerName",
        "label": "Education Management Owner",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "status",
        "label": "Coaching Institute Instructor Status",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending Review",
          "Approved",
          "Closed"
        ]
      },
      {
        "name": "employeeNo",
        "label": "Coaching Institute Employee Number",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "subject",
        "label": "Coaching Institute Subject",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "department",
        "label": "Coaching Institute Department",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending",
          "Approved",
          "Closed"
        ]
      }
    ],
    "columns": [
      {
        "key": "instructorCode",
        "label": "Coaching Institute Instructor Code"
      },
      {
        "key": "name",
        "label": "Coaching Institute Instructor Name"
      },
      {
        "key": "category",
        "label": "Coaching Institute Category"
      },
      {
        "key": "ownerName",
        "label": "Education Management Owner"
      },
      {
        "key": "status",
        "label": "Coaching Institute Instructor Status"
      },
      {
        "key": "employeeNo",
        "label": "Coaching Institute Employee Number"
      },
      {
        "key": "subject",
        "label": "Coaching Institute Subject"
      },
      {
        "key": "department",
        "label": "Coaching Institute Department"
      }
    ]
  },
  "entityPages": {
    "CoachingInstituteLearner": {
      "entityName": "CoachingInstituteLearner",
      "title": "Coaching Institute Learners",
      "route": "/coaching-institute-learners",
      "createAction": "Add Coaching Institute Learner",
      "intro": "Coaching Institute Management uses coaching institute learners to handle coaching institute operations with domain-specific tracking.",
      "searchPlaceholder": "Search coaching institute learners by code, name, category, owner, or status...",
      "emptyState": "No coaching institute learners have been added yet.",
      "fields": [
        {
          "name": "learnerCode",
          "label": "Coaching Institute Learner Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Coaching Institute Learner Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Coaching Institute Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Coaching Institute Learner Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "rollNo",
          "label": "Coaching Institute Roll Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "className",
          "label": "Coaching Institute Class / Batch",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "guardianName",
          "label": "Coaching Institute Guardian Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "learnerCode",
          "label": "Coaching Institute Learner Code"
        },
        {
          "key": "name",
          "label": "Coaching Institute Learner Name"
        },
        {
          "key": "category",
          "label": "Coaching Institute Category"
        },
        {
          "key": "ownerName",
          "label": "Education Management Owner"
        },
        {
          "key": "status",
          "label": "Coaching Institute Learner Status"
        },
        {
          "key": "rollNo",
          "label": "Coaching Institute Roll Number"
        },
        {
          "key": "className",
          "label": "Coaching Institute Class / Batch"
        },
        {
          "key": "guardianName",
          "label": "Coaching Institute Guardian Name"
        }
      ]
    },
    "CoachingInstituteInstructor": {
      "entityName": "CoachingInstituteInstructor",
      "title": "Coaching Institute Instructors",
      "route": "/coaching-institute-instructors",
      "createAction": "Manage Coaching Institute Instructor",
      "intro": "Coaching Institute Management uses coaching institute instructors to handle coaching institute operations with domain-specific tracking.",
      "searchPlaceholder": "Search coaching institute instructors by code, name, category, owner, or status...",
      "emptyState": "No coaching institute instructors have been added yet.",
      "fields": [
        {
          "name": "instructorCode",
          "label": "Coaching Institute Instructor Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Coaching Institute Instructor Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Coaching Institute Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Coaching Institute Instructor Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "employeeNo",
          "label": "Coaching Institute Employee Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "subject",
          "label": "Coaching Institute Subject",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "department",
          "label": "Coaching Institute Department",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "columns": [
        {
          "key": "instructorCode",
          "label": "Coaching Institute Instructor Code"
        },
        {
          "key": "name",
          "label": "Coaching Institute Instructor Name"
        },
        {
          "key": "category",
          "label": "Coaching Institute Category"
        },
        {
          "key": "ownerName",
          "label": "Education Management Owner"
        },
        {
          "key": "status",
          "label": "Coaching Institute Instructor Status"
        },
        {
          "key": "employeeNo",
          "label": "Coaching Institute Employee Number"
        },
        {
          "key": "subject",
          "label": "Coaching Institute Subject"
        },
        {
          "key": "department",
          "label": "Coaching Institute Department"
        }
      ]
    },
    "CoachingInstituteCourseBatch": {
      "entityName": "CoachingInstituteCourseBatch",
      "title": "Coaching Institute Course Batches",
      "route": "/coaching-institute-course-batches",
      "createAction": "Manage Coaching Institute CourseBatch",
      "intro": "Coaching Institute Management uses coaching institute course batches to handle coaching institute operations with domain-specific tracking.",
      "searchPlaceholder": "Search coaching institute course batches by code, name, category, owner, or status...",
      "emptyState": "No coaching institute course batches have been added yet.",
      "fields": [
        {
          "name": "courseBatchCode",
          "label": "Coaching Institute CourseBatch Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Coaching Institute CourseBatch Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Coaching Institute Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Coaching Institute CourseBatch Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "batchCode",
          "label": "Coaching Institute Batch Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "courseName",
          "label": "Coaching Institute Course Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "schedule",
          "label": "Coaching Institute Schedule",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "courseBatchCode",
          "label": "Coaching Institute CourseBatch Code"
        },
        {
          "key": "name",
          "label": "Coaching Institute CourseBatch Name"
        },
        {
          "key": "category",
          "label": "Coaching Institute Category"
        },
        {
          "key": "ownerName",
          "label": "Education Management Owner"
        },
        {
          "key": "status",
          "label": "Coaching Institute CourseBatch Status"
        },
        {
          "key": "batchCode",
          "label": "Coaching Institute Batch Code"
        },
        {
          "key": "courseName",
          "label": "Coaching Institute Course Name"
        },
        {
          "key": "schedule",
          "label": "Coaching Institute Schedule"
        }
      ]
    },
    "CoachingInstituteAssessment": {
      "entityName": "CoachingInstituteAssessment",
      "title": "Coaching Institute Assessments",
      "route": "/coaching-institute-assessments",
      "createAction": "Manage Coaching Institute Assessment",
      "intro": "Coaching Institute Management uses coaching institute assessments to handle coaching institute operations with domain-specific tracking.",
      "searchPlaceholder": "Search coaching institute assessments by code, name, category, owner, or status...",
      "emptyState": "No coaching institute assessments have been added yet.",
      "fields": [
        {
          "name": "assessmentCode",
          "label": "Coaching Institute Assessment Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Coaching Institute Assessment Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Coaching Institute Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Coaching Institute Assessment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "assessmentNo",
          "label": "Coaching Institute Assessment Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "assessmentType",
          "label": "Coaching Institute Assessment Type",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "marks",
          "label": "Coaching Institute Marks",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "assessmentCode",
          "label": "Coaching Institute Assessment Code"
        },
        {
          "key": "name",
          "label": "Coaching Institute Assessment Name"
        },
        {
          "key": "category",
          "label": "Coaching Institute Category"
        },
        {
          "key": "ownerName",
          "label": "Education Management Owner"
        },
        {
          "key": "status",
          "label": "Coaching Institute Assessment Status"
        },
        {
          "key": "assessmentNo",
          "label": "Coaching Institute Assessment Number"
        },
        {
          "key": "assessmentType",
          "label": "Coaching Institute Assessment Type"
        },
        {
          "key": "marks",
          "label": "Coaching Institute Marks"
        }
      ]
    },
    "CoachingInstituteFeeLedger": {
      "entityName": "CoachingInstituteFeeLedger",
      "title": "Coaching Institute Fee Ledgers",
      "route": "/coaching-institute-fee-ledgers",
      "createAction": "Manage Coaching Institute FeeLedger",
      "intro": "Coaching Institute Management uses coaching institute fee ledgers to handle coaching institute operations with domain-specific tracking.",
      "searchPlaceholder": "Search coaching institute fee ledgers by code, name, category, owner, or status...",
      "emptyState": "No coaching institute fee ledgers have been added yet.",
      "fields": [
        {
          "name": "feeLedgerCode",
          "label": "Coaching Institute FeeLedger Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Coaching Institute FeeLedger Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Coaching Institute Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Coaching Institute FeeLedger Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "receiptNo",
          "label": "Coaching Institute Receipt Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "amount",
          "label": "Coaching Institute Amount",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "paymentStatus",
          "label": "Coaching Institute Payment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "columns": [
        {
          "key": "feeLedgerCode",
          "label": "Coaching Institute FeeLedger Code"
        },
        {
          "key": "name",
          "label": "Coaching Institute FeeLedger Name"
        },
        {
          "key": "category",
          "label": "Coaching Institute Category"
        },
        {
          "key": "ownerName",
          "label": "Education Management Owner"
        },
        {
          "key": "status",
          "label": "Coaching Institute FeeLedger Status"
        },
        {
          "key": "receiptNo",
          "label": "Coaching Institute Receipt Number"
        },
        {
          "key": "amount",
          "label": "Coaching Institute Amount"
        },
        {
          "key": "paymentStatus",
          "label": "Coaching Institute Payment Status"
        }
      ]
    }
  },
  "reportSections": [
    {
      "heading": "Project Overview",
      "description": "A student-ready coaching institute management generated from the management template with domain modules, seed data, reports, Swagger docs, Docker support, screenshots, viva questions, PPT content, and submission documentation."
    },
    {
      "heading": "Demo Use Cases",
      "description": "Manage coaching institute learners for Coaching Institute Management, Track coaching institute instructors and operational ownership, Run enroll learner workflow, Generate coaching institute reports and audit history"
    },
    {
      "heading": "Learning Outcomes",
      "description": "Coaching Institute Management domain modelling, Education Management CRUD and dashboard design, Coaching Institute workflow automation, Student-ready documentation, screenshots, and Docker deployment"
    }
  ],
  "docs": {
    "problemStatement": "Coaching Institute Management needs a focused system for coaching institute learners, coaching institute instructors, coaching institute course batches, coaching institute assessments, workflows, reports, and audit visibility instead of manual spreadsheets.",
    "learningOutcomes": [
      "Coaching Institute Management domain modelling",
      "Education Management CRUD and dashboard design",
      "Coaching Institute workflow automation",
      "Student-ready documentation, screenshots, and Docker deployment"
    ]
  }
};
