import { Link, NavLink } from "react-router-dom";
import { Plus, LogOut, UserRound } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  return <header className="navbar"><div className="nav-inner">
    <Link to="/" className="brand"><span className="brand-mark">g</span> gather<span className="brand-dot">.</span></Link>
    <nav><NavLink to="/" end>Explore</NavLink>{user && <NavLink to="/create" className="create-link"><Plus size={16}/> Create poll</NavLink>}</nav>
    <div className="nav-user">{user ? <><span className="avatar">{user.name[0].toUpperCase()}</span><span className="user-name">{user.name}</span><button className="icon-button" onClick={logout} title="Log out"><LogOut size={17}/></button></> :
      <><Link className="login-link" to="/login">Log in</Link><Link className="button button-small" to="/register">Join community</Link></>}</div>
  </div></header>;
}
