export async function getUser() {
  await new Promise((resolve) => setTimeout(resolve, 2000));

  return [
    {
      id: 1,
      name: "Alice",
      email: "alice@example.com",
      type: "basic",
      role: "client",
    },
    {
      id: 2,
      name: "Bob",
      email: "bob@example.com",
      type: "premium",
      role: "admin",
    },
    {
      id: 3,
      name: "Charlie",
      email: "charlie@example.com",
      type: "enterprise",
      role: "moderator",
    },
    {
      id: 4,
      name: "Diana",
      email: "diana@example.com",
      type: "basic",
      role: "client",
    },
    {
      id: 5,
      name: "Ethan",
      email: "ethan@example.com",
      type: "premium",
      role: "moderator",
    },
    {
      id: 6,
      name: "Fiona",
      email: "fiona@example.com",
      type: "enterprise",
      role: "admin",
    },
    {
      id: 7,
      name: "George",
      email: "george@example.com",
      type: "basic",
      role: "client",
    },
    {
      id: 8,
      name: "Hannah",
      email: "hannah@example.com",
      type: "premium",
      role: "client",
    },
    {
      id: 9,
      name: "Ian",
      email: "ian@example.com",
      type: "enterprise",
      role: "admin",
    },
    {
      id: 10,
      name: "Jane",
      email: "jane@example.com",
      type: "basic",
      role: "moderator",
    },
    {
      id: 11,
      name: "Kyle",
      email: "kyle@example.com",
      type: "premium",
      role: "client",
    },
    {
      id: 12,
      name: "Luna",
      email: "luna@example.com",
      type: "enterprise",
      role: "admin",
    },
    {
      id: 13,
      name: "Max",
      email: "max@example.com",
      type: "basic",
      role: "client",
    },
    {
      id: 14,
      name: "Nina",
      email: "nina@example.com",
      type: "premium",
      role: "moderator",
    },
    {
      id: 15,
      name: "Oscar",
      email: "oscar@example.com",
      type: "enterprise",
      role: "client",
    },
    {
      id: 16,
      name: "Paula",
      email: "paula@example.com",
      type: "basic",
      role: "admin",
    },
    {
      id: 17,
      name: "Quinn",
      email: "quinn@example.com",
      type: "premium",
      role: "client",
    },
    {
      id: 18,
      name: "Ravi",
      email: "ravi@example.com",
      type: "enterprise",
      role: "moderator",
    },
    {
      id: 19,
      name: "Sophia",
      email: "sophia@example.com",
      type: "basic",
      role: "client",
    },
    {
      id: 20,
      name: "Tom",
      email: "tom@example.com",
      type: "premium",
      role: "admin",
    },
    {
      id: 21,
      name: "Uma",
      email: "uma@example.com",
      type: "enterprise",
      role: "client",
    },
    {
      id: 22,
      name: "Victor",
      email: "victor@example.com",
      type: "basic",
      role: "moderator",
    },
    {
      id: 23,
      name: "Wendy",
      email: "wendy@example.com",
      type: "premium",
      role: "client",
    },
    {
      id: 24,
      name: "Xander",
      email: "xander@example.com",
      type: "enterprise",
      role: "admin",
    },
    {
      id: 25,
      name: "Yara",
      email: "yara@example.com",
      type: "basic",
      role: "client",
    },
  ];
}

export async function getExpandUser() {
  await new Promise((resolve) => setTimeout(resolve, 2000));

  return [
    {
      id: 1,
      name: "Alice",
      email: "alice@example.com",
      type: "basic",
      role: "client",
      children: [
        {
          label: "Profile Info",
          age: 25,
          address: "123 Main St, City A",
          phone: "123-456-7890",
        },
        {
          label: "Subscription Info",
          startDate: "2025-01-01",
          endDate: "2025-12-31",
        },
      ],
    },
    {
      id: 2,
      name: "Bob",
      email: "bob@example.com",
      type: "premium",
      role: "admin",
      children: [
        {
          label: "Profile Info",
          age: 30,
          address: "456 Elm St, City B",
          phone: "234-567-8901",
        },
        {
          label: "Subscription Info",
          startDate: "2025-02-01",
          endDate: "2026-01-31",
        },
      ],
    },
  ];
}
