import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Auth from "./pages/Auth";
import CreatePoll from "./pages/CreatePoll";
import PollDetail from "./pages/PollDetail";
import { AuthProvider, useAuth } from "./context/AuthContext";

function Protected({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="empty-state">Loading…</div>;
  return user ? children : <Auth mode="login"/>;
}
function Layout() {
  return <><Navbar/><Routes><Route path="/" element={<Home/>}/><Route path="/login" element={<Auth mode="login"/>}/><Route path="/register" element={<Auth mode="register"/>}/><Route path="/create" element={<Protected><CreatePoll/></Protected>}/><Route path="/poll/:id" element={<PollDetail/>}/><Route path="*" element={<Home/>}/></Routes></>;
}
export default function App() { return <BrowserRouter><AuthProvider><Layout/></AuthProvider></BrowserRouter>; }
