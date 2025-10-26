import './App.css';
import { gql } from '@apollo/client';
import { useQuery } from '@apollo/client/react';

const GET_TODOS_WITH_USER = gql`
  query GetTodosWithUser {
    getTodos {
      id
      title
      completed
      user {
        name
        email
        website
      }
    }
  }
`;

function App() {
  const { data, loading, error } = useQuery(GET_TODOS_WITH_USER);

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen">
        <h1 className="text-2xl font-bold animate-pulse text-blue-500">
          Loading...
        </h1>
      </div>
    );
  if (error)
    return (
      <div className="flex justify-center items-center h-screen">
        <h2 className="text-2xl font-bold text-red-500">{error.message}</h2>
      </div>
    );

  return (
    <div className="container mx-auto px-4 py-8 ">
      <h2 className="text-3xl font-bold text-center mb-8 text-red-600 animate-pulse">
        Todos with User Info - GraphQL
      </h2>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white shadow-lg rounded-lg overflow-hidden">
          <thead className="bg-indigo-600 text-white">
            <tr>
              <th className="py-3 px-6 text-left">Todo ID</th>
              <th className="py-3 px-6 text-left">Title</th>
              <th className="py-3 px-6 text-left">Completed</th>
              <th className="py-3 px-6 text-left">User Name</th>
              <th className="py-3 px-6 text-left">Email</th>
              <th className="py-3 px-6 text-left">Website</th>
            </tr>
          </thead>
          <tbody>
            {data.getTodos.map((todo) => (
              <tr
                key={todo.id}
                className="border-b hover:bg-indigo-50 transition-colors duration-300"
              >
                <td className="py-3 px-6">{todo.id}</td>
                <td className="py-3 px-6">{todo.title}</td>
                <td
                  className={`py-3 px-6 font-bold ${
                    todo.completed ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  {todo.completed ? '✔️ Completed' : '❌ Pending'}
                </td>
                <td className="py-3 px-6">{todo.user?.name || 'N/A'}</td>
                <td className="py-3 px-6">{todo.user?.email || 'N/A'}</td>
                <td className="py-3 px-6">
                  <a
                    href={`http://${todo.user?.website}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-500 hover:underline"
                  >
                    {todo.user?.website || 'N/A'}
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}


export default App;
