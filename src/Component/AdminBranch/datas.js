// src/data/data.js

export const agencies = [
  {
    id: 1,
    name: "XYZ Agency",
    types: ["sanitary", "catering"],
    employees: [
      { id: 1, name: "John Doe", present: true },
      { id: 2, name: "Mia", present: false },
    ],
  },
  {
    id: 2,
    name: "ABC Agency",
    types: ["sanitary"],
    employees: [
      { id: 3, name: "Alice", present: true },
      { id: 4, name: "Bob", present: false },
      { id: 5, name: "Charlie", present: false },
    ],
  },
  {
    id: 3,
    name: "QRS Agency",
    types: ["catering", "sanitary", "security"],
    employees: [
      { id: 6, name: "Daniel", present: true },
      { id: 7, name: "Eva", present: true },
    ],
  },
  {
    id: 4,
    name: "Harish Agency",
    types: ["teasing", "sanitary", "abathu manithan"],
    employees: [
      { id: 6, name: "hari", present: true },
      { id: 7, name: "shhh", present: true },
    ],
  },
  {
    id: 5,
    name: "Jansss Agency",
    types: ["baby soap supplier", "sanitary"],
    employees: [
      { id: 6, name: "jayasri vs", present: true },
      { id: 7, name: "harish", present: true },
    ],
  },
  {
    id: 6,
    name: "Gayathri Agency",
    types: ["poi solum velai", "sanitary"],
    employees: [
      { id: 6, name: "Ashik", present: true },
      { id: 7, name: "Jack sparrow", present: true },
    ],
  },
  {
    id: 7,
    name: "Janupriya Agency",
    types: ["catering", "sanitary", "makeup artist"],
    employees: [
      { id: 6, name: "Agalya", present: true },
      { id: 7, name: "madhu", present: true },
    ],
  },
  {
    id: 8,
    name: "Barath Agency",
    types: ["catering", "sanitary"],
    employees: [
      { id: 6, name: "CS", present: true },
      { id: 7, name: "harshan", present: true },
    ],
  },

];

export const employees = [
  { id: 1, name: "Alice", email: "alice@gmail.com", role: "Employee", agency: "Development", position: "Developer" },
  { id: 2, name: "Bob", email: "bob@gmail.com", role: "Employee", agency: "Testing", position: "Tester" },
  { id: 3, name: "Raj", email: "raj@gmail.com", role: "Canteen Employee", agency: "Catering", position: "Chef" },
  { id: 4, name: "Kumar", email: "kumar@gmail.com", role: "Canteen Employee", agency: "Catering", position: "Helper" },
  { id: 5, name: "Anu", email: "anu@gmail.com", role: "Sanitary Employee", agency: "Sanitary", position: "Cleaner" },
  { id: 6, name: "Ravi", email: "ravi@gmail.com", role: "Sanitary Employee", agency: "Sanitary", position: "Supervisor" },
  { id: 7, name: "Gayathri", email: "gayathri@gmail.com", role: "Employee", agency: "Management", position: "Supervisor" }
];

export const attendance = [
  { id: 1, date: "2025-08-10", status: "Present" },
  { id: 2, date: "2025-08-10", status: "Absent" },
  { id: 3, date: "2025-08-10", status: "Present" },
  { id: 4, date: "2025-08-10", status: "Present" },
  { id: 5, date: "2025-08-10", status: "Present" },
  { id: 6, date: "2025-08-10", status: "Present" },
  { id: 7, date: "2025-08-10", status: "Present" }
];
