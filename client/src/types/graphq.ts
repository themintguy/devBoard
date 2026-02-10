export interface Project {
  id: string;
  title: string;
  userId: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  projects: Project[];
}

export interface GetUsersData {
  users: User[];
}

// Mutation variables
export interface CreateProjectVars {
  title: string;
  userId: string;
}

// Mutation result
export interface CreateProjectData {
  createProject: Project;
}
