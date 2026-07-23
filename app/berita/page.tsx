"use client";
import "../styles/berita.css"
import Link from 'next/link';

import { Typography, Button } from 'antd';
const { Title, Paragraph } = Typography;

export default function Berita() {
    return(
        <div className = "berita">
            <Title>Latest News</Title>
            <div className="berita-content">
                <div className="berita-item1">
                    <Paragraph className="berita-description">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                    </Paragraph>
                </div>
                <div className="berita-item2">
                    <Paragraph className="berita-description">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                    </Paragraph>
                </div>
            </div>
            <div className="berita-buttons">
                <Button className="berita-button" type="primary">Read More</Button>
                <Link href="/">
                    <Button className="berita-button">Back to Home</Button>
                </Link>
            </div>
        </div>
    )
}
