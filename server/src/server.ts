import express, { type Application } from "express";
import { graphqlHTTP } from "express-graphql";
import { schema } from "./schema/schemaLoader";
import { users } from "./db/users";
import { projects } from "./db/projects";
import { createProjectArgs } from "./types/projectArgs.types";
import cors from "cors";




const root = {
  hello: () => "hello from k31",
  hi: () => {
    return "hi from k31";
  },
  //   users: () =>
  //     users.map(user =>({
  //         ...users,
  //         projects: projects.filter(project => project.userId === user.id)
  //     ))

//   users: () =>
//     users.map((user) => ({
//       ...user, // spread the individual user, not the array
//       projects: projects.filter((project) => project.userId === user.id),
//     })),

users: () => {
    return users.map(user => ({
      ...user,
      projects: projects.filter(project => project.userId === user.id)
    }));
},

  projects: () => projects,

  createProject: ({title,userId}: createProjectArgs)  => {
    const newProject = {
        id:String(projects.length+101),
        title,
        userId
    };

    projects.push(newProject);
    return newProject;
  }
};

const app: Application = express();

app.use(cors());

app.use("/graphql",graphqlHTTP({
    schema,
    rootValue: root,
    graphiql: true,
  }),
);

export default app;
