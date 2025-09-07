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
    types: ["catering","sanitary","security"],
    employees: [
      { id: 6, name: "Daniel", present: true },
      { id: 7, name: "Eva", present: true },
    ],
  },
];
