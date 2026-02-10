import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import type { GetUsersData, CreateProjectData , CreateProjectVars } from "./types/graphq";
import { useMutation } from "@apollo/client/react";
import { useState } from "react";

const GET_USERS = gql`
  query {
    users {
      id
      name
      projects {
        title
      }
    }
  }
`;

const CREATE_PROJECT = gql`
mutation CreateProject($title: String! , $userId: ID!){
  CreateProject(title:$title,userId: $userId){
    id
    title
    userId
  }
}
`

// function App() {
//   const { loading, error, data } = useQuery<GetUsersData>(GET_USERS);

//   if (loading) return <p>Loading...</p>;
//   if (error) return <p>Error: {error.message}</p>;

//   return (
//     <div>
//       <h1>Users & Projects</h1>
//       <ul>
//         {data?.users.map((user) => (
//           <li key={user.id}>
//             <strong>{user.name}</strong>
//             <ul>
//               {user.projects.map((p) => (
//                 <li key={p.title}>{p.title}</li>
//               ))}
//             </ul>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

function App() {
  const { loading, error, data } = useQuery<GetUsersData>(GET_USERS);

  const [createProject] = useMutation<CreateProjectData, CreateProjectVars>(
    CREATE_PROJECT,
    {
      refetchQueries: [{ query: GET_USERS }],
    },
  );

  const [title, setTitle] = useState("");
  const [userId, setUserId] = useState("");

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!title || !userId) return;

    createProject({ variables: { title, userId } });
    setTitle("");
    setUserId("");
  };

  return (
    <div>
      <h1>Users & Projects</h1>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Project title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <input
          placeholder="User ID"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          required
        />
        <button type="submit">Add Project</button>
      </form>

      <ul>
        {data?.users.map((user) => (
          <li key={user.id}>
            <strong>{user.name}</strong>
            <ul>
              {user.projects.map((p) => (
                <li key={p.id}>{p.title}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default App;
