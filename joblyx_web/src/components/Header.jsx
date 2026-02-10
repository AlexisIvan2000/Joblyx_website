import React from "react";

export function Header() {
    return (
        <header className="header">
            <div className="logo_content">
                <img src="/jobyx_logo.png" alt="Logo" className="logo" />
                <h1 className="app_name">Joblyx </h1>
            </div>
            <div className="nav_links">
                <a href="/About" className="nav_link">About</a>
                <a href="/Features" className="nav_link">Features</a>
                <a href="/Download" className="nav_link">Download</a>
            </div>
        </header>

    );
}