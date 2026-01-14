import { NavLink } from 'react-router-dom';
import './Sidebar.css';

function Sidebar() {
    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <h1 className="sidebar-title">Business Plan</h1>
                <span className="sidebar-subtitle">MVP Builder</span>
            </div>

            <nav className="sidebar-nav">
                <NavLink
                    to="/"
                    className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                >
                    <span className="nav-icon">📊</span>
                    <span className="nav-text">Plan Anual Base</span>
                </NavLink>

                <NavLink
                    to="/reportes"
                    className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                >
                    <span className="nav-icon">📈</span>
                    <span className="nav-text">Reportes</span>
                </NavLink>
            </nav>

            <div className="sidebar-footer">
                <p>v1.0.0</p>
            </div>
        </aside>
    );
}

export default Sidebar;
