import React from 'react';
import './MobileHero.css';

const imgVector = "https://www.figma.com/api/mcp/asset/515aed32-2bff-4d68-879a-745ad7e04f3f";
const imgGroup1 = "https://www.figma.com/api/mcp/asset/7866eade-ccd0-4e89-afb8-36cbdf66f9f8";
const imgGroup2 = "https://www.figma.com/api/mcp/asset/09710f15-a4a7-4704-a8c7-99852651efe7";
const imgVector3 = "https://www.figma.com/api/mcp/asset/9c90624d-14c8-4663-9f47-b6195091fbd5";

export default function MobileHero() {
  return (
    <div className="mobile-hero">
      <img alt="background" src={imgVector} className="hero-background" />
      <div className="hero-content">
        <img alt="text" src={imgGroup1} />
        <img alt="text" src={imgGroup2} />
        <div className="search-bar-mobile">
          <img alt="search-bar" src={imgVector3} />
        </div>
      </div>
    </div>
  );
}
