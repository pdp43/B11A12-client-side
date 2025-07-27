import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import {
  
  RouterProvider,
} from "react-router";
import { router } from './Routes/Routes.jsx';
import { ToastContainer } from 'react-toastify';
import AuthProvider from './provider/AuthProvider.jsx';

const queryClient = new QueryClient();

createRoot(document.getElementById('root')).render(
  <StrictMode>
     <QueryClientProvider client={queryClient}>
    <div className="font-urbanist">
     <AuthProvider>
       <RouterProvider router={router} />
       <ToastContainer />
    </AuthProvider>
    </div>
    </QueryClientProvider>
  </StrictMode>,
)
