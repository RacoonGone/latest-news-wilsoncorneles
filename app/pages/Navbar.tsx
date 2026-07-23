"use client";
import Link from 'next/link';
import "../styles/navbar.css";
import { HomeOutlined, FileTextOutlined } from '@ant-design/icons';

const navitems = [
    { label: "About Me", to: "/", icon: HomeOutlined },
    { label: "Latest News", to: "/berita", icon: FileTextOutlined },
]

export default function Navbar() {
    return (
        <nav className="navsidebar active">
            <div className="navtop">
                <img src="https://yt3.googleusercontent.com/ytc/AIdro_nm0pfioyxnkagcO4bbPmq0lH5dbzE6EXdG4ipBqIXM8UU=s900-c-k-c0x00ffffff-no-rj" alt="Logo" className="navlogo" />
                <div className="navlabel">SMK TRI RATNA</div>
            </div>

            <ul className="navcontent">
                {navitems.map((item) => (
                    <li key={item.to} className="navitem visible">
                        <Link href={item.to} className="navlink">
                            <item.icon className="navicon" />
                            {item.label}
                        </Link>
                    </li>
                ))}
            </ul>

            <div className="navbottom">
                <p>Assignment 2026</p>
            </div>
        </nav>
    )
}