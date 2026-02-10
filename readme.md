A User has many Projects

A Project has many Tasks

A Task belongs to one Project and one User


Schema = defines what exists

Resolver = defines how you get it

Express = hosts the endpoint (/graphql)

Client = will later ask queries


| Concept            | Definition                        | Your code example                                      |
| ------------------ | --------------------------------- | ------------------------------------------------------ |
| **Type**           | Blueprint for data                | `type User { id: ID!, name: String!, email: String! }` |
| **Query**          | Entry points clients can ask for  | `type Query { users: [User] }`                         |
| **Resolver**       | Function that fetches actual data | `users: () => users`                                   |
| **Data**           | Actual runtime values             | `[{id: "1", name: "Alice"}]`                           |
| **Client Request** | What the frontend asks            | `query { users { id name } }`                          |
| **Response**       | Data GraphQL sends back           | `{"data": {"users": [{"id":"1","name":"Alice"}]}}`     |



