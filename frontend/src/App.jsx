import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Feed from './pages/Feed';

// Landing and the auth pages bring their own header, so they render bare.
// Everything else gets the simple nav via <Shell>.
function Shell({ children }) {
  return (
    <>
      <nav className="page-nav">
        <Link to="/">Home</Link>
        <Link to="/login">Login</Link>
        <Link to="/signup">Sign up</Link>
        <Link to="/feed">Feed</Link>
      </nav>
      <div className="page-shell">{children}</div>
    </>
  );
}

// Add a <Route> here for every new page you build.
// Person A: the protected-route wrapper goes in this file.
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route
          path="/feed"
          element={
            <Shell>
              <Feed />
            </Shell>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
