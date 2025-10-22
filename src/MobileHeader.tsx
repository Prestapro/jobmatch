
import React from 'react';
import './MobileHeader.css';

const imgVector = "https://www.figma.com/api/mcp/asset/8cc6311e-64fa-4f22-8770-d294bb96c3d8";
const imgVector1 = "https://www.figma.com/api/mcp/asset/62627957-3ee0-453a-8fab-c881b5d1d2e0";
const imgVector2 = "https://www.figma.com/api/mcp/asset/b846aa2f-2ab7-4651-b3e9-aa5e7654ffa9";
const imgGroup = "https://www.figma.com/api/mcp/asset/4d2d6c01-a17a-46ce-b910-843d609b2410";
const imgGroup1 = "https://www.figma.com/api/mcp/asset/45064a6e-90db-47c1-9c31-3aa5ef849718";
const imgGroup2 = "https://www.figma.com/api/mcp/asset/00e2787b-35a9-4dc5-b37a-25d37a2324cc";
const imgGroup3 = "https://www.figma.com/api/mcp/asset/4b7331df-d902-40f9-8a35-ece6a12a07b1";
const imgGroup4 = "https://www.figma.com/api/mcp/asset/249830db-556c-4f85-aec8-0d9ec7d3f2e0";
const imgGroup5 = "https://www.figma.com/api/mcp/asset/cb090dde-10af-4f8e-9b4c-d6227b68299c";
const imgGroup6 = "https://www.figma.com/api/mcp/asset/cc52f123-fc82-4658-bba9-ca3eae779eb8";


export default function MobileHeader() {
  return (
    <div className="mobile-header">
      <div className="hamburger-menu">
        <img alt="menu" src={imgVector} />
        <img alt="menu" src={imgVector1} />
        <img alt="menu" src={imgVector2} />
      </div>
      <div className="logo-mobile">
        <img alt="logo" src={imgGroup2} />
        <img alt="logo" src={imgGroup4} />
      </div>
      <div className="login-button-mobile">
        <img alt="login" src={imgGroup6} />
      </div>
    </div>
  );
}
