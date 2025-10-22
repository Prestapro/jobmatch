import React from 'react';
import './MobilePopularDirections.css';

const icon1 = "https://www.figma.com/api/mcp/asset/e4c6f942-9776-472d-af5a-776b67f374de";
const icon2 = "https://www.figma.com/api/mcp/asset/13bedf5d-ed95-45f2-930f-c1deccd83b66";
const icon3 = "https://www.figma.com/api/mcp/asset/e7cab6ef-50f8-4be9-8511-ce927c6cc1be";
const icon4 = "https://www.figma.com/api/mcp/asset/030806ff-5003-4674-a993-41e52e3050f6";
const icon5 = "https://www.figma.com/api/mcp/asset/515aed32-2bff-4d68-879a-745ad7e04f3f";
const icon6 = "https://www.figma.com/api/mcp/asset/7866eade-ccd0-4e89-afb8-36cbdf66f9f8";
const icon7 = "https://www.figma.com/api/mcp/asset/09710f15-a4a7-4704-a8c7-99852651efe7";
const icon8 = "https://www.figma.com/api/mcp/asset/9c90624d-14c8-4663-9f47-b6195091fbd5";

export default function MobilePopularDirections() {
  return (
    <div className="mobile-popular-directions">
      <h2>Популярные направления</h2>
      <div className="directions-grid-mobile">
        <div className="direction-item-mobile">
          <img src={icon1} alt="" />
          <p>IT и разработка</p>
        </div>
        <div className="direction-item-mobile">
          <img src={icon2} alt="" />
          <p>Продажи</p>
        </div>
        <div className="direction-item-mobile">
          <img src={icon3} alt="" />
          <p>Маркетинг</p>
        </div>
        <div className="direction-item-mobile">
          <img src={icon4} alt="" />
          <p>Финансы</p>
        </div>
        <div className="direction-item-mobile">
          <img src={icon5} alt="" />
          <p>Административный персонал</p>
        </div>
        <div className="direction-item-mobile">
          <img src={icon6} alt="" />
          <p>HR</p>
        </div>
        <div className="direction-item-mobile">
          <img src={icon7} alt="" />
          <p>Дизайн</p>
        </div>
        <div className="direction-item-mobile">
          <img src={icon8} alt="" />
          <p>Производство</p>
        </div>
      </div>
    </div>
  );
}
