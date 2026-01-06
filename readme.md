🚀 PostgreSQL + Prisma ORM (CRUD Practice)

A simple hands-on project to understand Prisma ORM with PostgreSQL, focusing on real-world relational database operations using Node.js and TypeScript.

This project demonstrates how Prisma makes database development faster, cleaner, and production-ready compared to writing raw SQL queries.

✨ Highlights
🔹 PostgreSQL relational database
🔹 Prisma ORM with type safety
🔹 Clean and readable database queries
🔹 Real-world relations (User, Post, Profile)
🔹 Beginner-friendly but production-oriented

| Technology | Usage               |
| ---------- | ------------------- |
| Node.js    | Runtime             |
| TypeScript | Type safety         |
| PostgreSQL | Relational database |
| Prisma ORM | Database ORM        |

.
├── prisma/
│   ├── schema.prisma
│   └── migrations/
├── src/
│   ├── lib/
│         └── prisma.ts
│   
├── crud.ts
├── package.json
└── README.md



🧩 Database Operations Covered
✅ Create User
await prisma.user.create({
  data: {
    name: "Jhankar Mahbub",
    email: "jhankarmahbub@gmail.com",
  },
});

✅ Create Post (User Relation)
await prisma.post.create({
  data: {
    title: "This is title",
    content: "this is a big content",
    authorID: 1,
  },
});

✅ Create Profile (One-to-One)
await prisma.profile.create({
  data: {
    bio: "Full stack developer",
    userID: 1,
  },
});

🔍 Fetch Users with Relations
Using select instead of include for better control and performance.
await prisma.user.findMany({
  select: {
    id: true,
    name: true,
    email: true,
    posts: true,
    profile: true,
  },
});

🗑️ Delete User
⚠️ If a user has related posts or profile, those must be deleted first unless cascading is enabled.
await prisma.user.delete({
  where: { id: 2 },
});


🔁 Upsert User (Update or Create)
await prisma.user.upsert({
  where: { email: "arpandey.web@gmail.com" },
  update: { name: "Arpan Dey" },
  create: {
    name: "ARPAN DEY",
    email: "arponthelearner@gmail.com",
  },
});


⚡ Why Prisma ORM?
🚫 No raw SQL
🧠 Type-safe queries
🚀 Faster development
🏗️ Production-ready
🔗 Easy relation handling
Compared to traditional PostgreSQL queries, Prisma dramatically reduces boilerplate and improves maintainability.


▶️ Run Locally
1️⃣ Clone the repository
git clone <repo-url>

2️⃣ Install dependencies
npm install
3️⃣ Setup environment variables

Create a .env file:
DATABASE_URL="postgresql://user:password@localhost:5432/db_name"

4️⃣ Run migrations
npx prisma migrate dev

5️⃣ Start the project
npm run dev

📚 Learning Outcome
Through this project, I learned:
Relational data modeling in PostgreSQL
Prisma schema design
One-to-One & One-to-Many relations
Safe CRUD and upsert operations
Writing clean, maintainable backend code

👨‍💻 Author
Arpan Dey
Junior MERN Stack Developer