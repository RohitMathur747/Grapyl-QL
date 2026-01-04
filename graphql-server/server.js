const express = require("express");
const { graphqlHTTP } = require("express-graphql");
const { buildSchema } = require("graphql");

// Sample data
const books = [
  {
    id: "1",
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    year: 1925,
    genre: "Novel",
  },
  {
    id: "2",
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    year: 1960,
    genre: "Southern Gothic",
  },
];

// Sample users for login
const users = [
  { username: "admin", password: "password" },
  { username: "user", password: "1234" },
];

// GraphQL Schema
const schema = buildSchema(`
  type Book {
    id: ID!
    title: String!
    author: String!
    year: Int
    genre: String
  }

  type LoginResponse {
    success: Boolean!
    message: String
  }

  type Query {
    books: [Book!]!
    book(id: ID!): Book
    searchBooks(query: String!): [Book!]!
  }

  type Mutation {
    login(username: String!, password: String!): LoginResponse!
  }
`);

// Resolvers
const root = {
  books: () => books,

  book: ({ id }) => {
    const found = books.find((b) => b.id === id);
    if (!found) {
      throw new Error(`Book with ID ${id} not found`);
    }
    return found;
  },

  searchBooks: ({ query }) => {
    const q = query.toLowerCase();
    return books.filter(
      (b) =>
        b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q)
    );
  },

  login: ({ username, password }) => {
    const user = users.find(
      (u) => u.username === username && u.password === password
    );
    if (user) {
      return { success: true, message: "Login successful" };
    } else {
      return { success: false, message: "Invalid credentials" };
    }
  },
};

// Express App
const app = express();

app.use(
  "/graphql",
  graphqlHTTP({
    schema,
    rootValue: root,
    graphiql: true,
  })
);

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`🚀 GraphQL Server Running: http://localhost:${PORT}/graphql`);
});
