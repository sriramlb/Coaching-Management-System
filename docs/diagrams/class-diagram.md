# Class Diagram

```mermaid
classDiagram
  class User {
    +id
    +name
    +email
    +role
  }
  class CoachingInstituteLearner {
    +learnerCode
    +name
    +category
    +ownerName
    +status
    +rollNo
  }
  class CoachingInstituteInstructor {
    +instructorCode
    +name
    +category
    +ownerName
    +status
    +employeeNo
  }
  class CoachingInstituteCourseBatch {
    +courseBatchCode
    +name
    +category
    +ownerName
    +status
    +batchCode
  }
  class CoachingInstituteAssessment {
    +assessmentCode
    +name
    +category
    +ownerName
    +status
    +assessmentNo
  }
  class CoachingInstituteFeeLedger {
    +feeLedgerCode
    +name
    +category
    +ownerName
    +status
    +receiptNo
  }
  class AuditLog {
    +id
    +action
    +entity
    +createdAt
  }
  CoachingInstituteLearner --> CoachingInstituteInstructor
  CoachingInstituteLearner --> CoachingInstituteCourseBatch
  CoachingInstituteLearner --> CoachingInstituteAssessment
  CoachingInstituteLearner --> CoachingInstituteFeeLedger
  User --> AuditLog
```
