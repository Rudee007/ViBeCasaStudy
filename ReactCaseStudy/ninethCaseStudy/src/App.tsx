import './App.css'
import React,{ lazy,Suspense } from 'react'
import { BrowserRouter as Router, Routes, Route,Link } from 'react-router-dom';
import Loader from './components/Loader';


const AdminPanel = lazy(() => import('./AdminPanel'));


class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return <div>Failed to load 😕</div>;
    return this.props.children;
  }
}

export default function App() {



  return (
    <Router>


      <Routes>
 <Route
        path="/"
        element={
          <div>
            <h2>Main App</h2>
            <Link to="/admin">Go to Admin Panel</Link>

          </div>
        }
      />
    <Route 
      path='/admin' 

      element={
        <ErrorBoundary>
          <Suspense fallback={<Loader />}>
           <AdminPanel/>
          </Suspense>
        </ErrorBoundary>
      
      }/>
    
    </Routes>

    </Router>
  );
}

