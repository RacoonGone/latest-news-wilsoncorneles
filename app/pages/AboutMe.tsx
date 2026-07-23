"use client";
import "../styles/aboutme.css"

import { Typography, Button } from 'antd';

const { Title, Paragraph } = Typography;

export default function AboutMe() {
    return(
        <div className = "aboutme">
            <Title level={1} className="aboutme-title">Selamat Datang di SMK TRI RATNA</Title>
            <Paragraph className="aboutme-description">
              SMK TRI RATNA adalah Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </Paragraph>
            <img src="https://i.pinimg.com/736x/a7/3f/68/a73f68b261f81b52500afd386c5dd331.jpg" alt="SMK TRI RATNA" className="aboutme-image" />
            <Button className="aboutme-button">Learn More</Button>
          </div>
    )
}