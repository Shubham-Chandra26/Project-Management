const employees= [
    {
      "id": 1,
      "email": "employee1@example.com",
      "password": "123",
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
      "email": "employee2@example.com",
      "password": "123",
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
      "email": "employee3@example.com",
      "password": "123",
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
      "email": "employee4@example.com",
      "password": "123",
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
      "email": "employee5@example.com",
      "password": "123",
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
]


const admins = [
    {
      "id": 1,
      "email": "admin@example.com",
      "password": "123"
    }
]

export const setLocalStorage = () => {
    localStorage.setItem("employees", JSON.stringify(employees))
    localStorage.setItem("admins", JSON.stringify(admins))  
}

export const getLocalStorage = () => {
    const employees = JSON.parse(localStorage.getItem("employees"))
    const admins = JSON.parse(localStorage.getItem("admins"))
    return {employees, admins}

}