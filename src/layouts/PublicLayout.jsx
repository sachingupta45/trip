import React from 'react'
import Header from '../components/layouts/Header'
import { Outlet } from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google';
import {
  useQuery,
  useMutation,
  useQueryClient,
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'

const PublicLayout = () => {

  const queryClient = new QueryClient();
  
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <GoogleOAuthProvider clientId={import.meta.env.VITE_CLIENT_ID}>
          <Header />
          <Outlet />
        </GoogleOAuthProvider>;
      </QueryClientProvider>
    </>
  )
}

export default PublicLayout
