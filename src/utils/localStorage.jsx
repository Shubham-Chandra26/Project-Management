
const employees = [
  {
    "id": 1,
    "firstName": "Aarav",
    "email": "e@e.com",
    "password": "123",
    "taskCounts": { "active": 1, "newTask": 1, "completed": 1, "failed": 1 },
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completedTask": false,
        "failedTask": false,
        "taskTitle": "Prepare Sales Report",
        "taskDescription": "Compile Q1 sales data into a report",
        "taskDate": "2026-03-05",
        "category": "Reporting"
      },
       {
        "active": false,
        "newTask": true,
        "completedTask": false,
        "failedTask": false,
        "taskTitle": "Make a Login Page",
        "taskDescription": "Compile Q1 sales data into a report",
        "taskDate": "2026-03-05",
        "category": "Reporting"
      },
      {
        "active": false,
        "newTask": false,
        "completedTask": true,
        "failedTask": false,
        "taskTitle": "Client Meeting",
        "taskDescription": "Discuss project requirements with client",
        "taskDate": "2026-02-28",
        "category": "Meetings"
      },
      {
        "active": false,
        "newTask": false,
        "completedTask": false,
        "failedTask": true,
        "taskTitle": "Update CRM",
        "taskDescription": "Enter new leads into CRM system",
        "taskDate": "2026-02-25",
        "category": "Data Entry"
      }
    ]
  },
  {
    "id": 2,
    "firstName": "Vihaan",
    "email": "employee2@example.com",
    "password": "123",
    "taskCounts": { "active": 1, "newTask": 1, "completed": 1, "failed": 0 },
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completedTask": false,
        "failedTask": false,
        "taskTitle": "Design Landing Page",
        "taskDescription": "Create mockups for new product landing page",
        "taskDate": "2026-03-07",
        "category": "Design"
      },
      {
        "active": false,
        "newTask": false,
        "completedTask": true,
        "failedTask": false,
        "taskTitle": "Team Presentation",
        "taskDescription": "Present project updates to management",
        "taskDate": "2026-02-27",
        "category": "Presentation"
      }
    ]
  },
  {
    "id": 3,
    "firstName": "Ananya",
    "email": "employee3@example.com",
    "password": "123",
    "taskCounts": { "active": 1, "newTask": 1, "completed": 1, "failed": 0 },
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completedTask": false,
        "failedTask": false,
        "taskTitle": "Code Review",
        "taskDescription": "Review pull requests for bug fixes",
        "taskDate": "2026-03-06",
        "category": "Development"
      },
      {
        "active": false,
        "newTask": false,
        "completedTask": true,
        "failedTask": false,
        "taskTitle": "Deploy Update",
        "taskDescription": "Deploy latest patch to production",
        "taskDate": "2026-02-29",
        "category": "Deployment"
      }
    ]
  },
  {
    "id": 4,
    "firstName": "Ishani",
    "email": "employee4@example.com",
    "password": "123",
    "taskCounts": { "active": 1, "newTask": 1, "completed": 1, "failed": 0 },
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completedTask": false,
        "failedTask": false,
        "taskTitle": "Market Research",
        "taskDescription": "Analyze competitor pricing strategies",
        "taskDate": "2026-03-08",
        "category": "Research"
      },
      {
        "active": false,
        "newTask": false,
        "completedTask": true,
        "failedTask": false,
        "taskTitle": "Prepare Newsletter",
        "taskDescription": "Draft March newsletter for customers",
        "taskDate": "2026-02-26",
        "category": "Marketing"
      }
    ]
  },
  {
    "id": 5,
    "firstName": "Arjun",
    "email": "employee5@example.com",
    "password": "123",
    "taskCounts": { "active": 1, "newTask": 1, "completed": 0, "failed": 1 },
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completedTask": false,
        "failedTask": false,
        "taskTitle": "Inventory Check",
        "taskDescription": "Audit warehouse stock levels",
        "taskDate": "2026-03-09",
        "category": "Logistics"
      },
      {
        "active": false,
        "newTask": false,
        "completedTask": false,
        "failedTask": true,
        "taskTitle": "Supplier Follow-up",
        "taskDescription": "Contact supplier about delayed shipment",
        "taskDate": "2026-02-24",
        "category": "Procurement"
      }
    ]
  }
];
 

const admin = [
    {
      "id": 1,
      "email": "admin@example.com",
      "password": "123"
    }
]

export const setLocalStorage = () => {
    localStorage.setItem("employees", JSON.stringify(employees))
    localStorage.setItem("admin", JSON.stringify(admin))  
}

export const getLocalStorage = () => {
    const employees = JSON.parse(localStorage.getItem("employees"))
    const admin = JSON.parse(localStorage.getItem("admin"))
    return {employees, admin}

}