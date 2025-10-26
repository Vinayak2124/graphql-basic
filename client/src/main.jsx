import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ApolloClient, InMemoryCache,HttpLink } from "@apollo/client";
import { ApolloProvider } from "@apollo/client/react";

const link = new HttpLink({
  uri: "http://localhost:8000/graphql", // Your GraphQL endpoint
});

const client = new ApolloClient({
  cache: new InMemoryCache(),
  link: link, // <-- This is required
});


createRoot(document.getElementById('root')).render(
  <StrictMode >
    <ApolloProvider client = {client}>
      <App  />
      </ApolloProvider>
  </StrictMode>,
)
