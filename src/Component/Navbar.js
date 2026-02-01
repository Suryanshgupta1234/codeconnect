import React from 'react';


export default function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow">
            <div className="container-fluid">
                <a className="navbar-brand d-flex align-items-center" href="#">
                    {/* Use {logo} in curly braces, not a string path */}
                    <img
                        src={process.env.PUBLIC_URL + '/logo.png'}
                        alt="logo"
                        style={{ height: '60px', width: 'auto', marginRight: '15px',objectFit: 'contain' }}
                    />
                    <span className="fw-bold fs-5 text-light">CodeConnect</span>
                </a>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav">
                        <li className="nav-item"><a className="nav-link active" href="#">Home</a></li>
                        <li className="nav-item"><a className="nav-link active" href="#">Notes</a></li>
                        <li className="nav-item"><a className="nav-link active" href="#">Hackathons</a></li>
                        <li className="nav-item"><a className="nav-link active" href="#">Placement Desk</a></li>
                        <li className="nav-item"><a className="nav-link active" href="#">Code Discussion</a></li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}