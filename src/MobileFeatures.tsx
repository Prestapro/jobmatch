import React from 'react';
import './MobileFeatures.css';

const icon1 = "https://www.figma.com/api/mcp/asset/57ff910e-4ff6-4fbe-b65d-bb8a089d4794";
const icon2 = "https://www.figma.com/api/mcp/asset/ddf370e1-5dd5-43ad-8fff-0d7066c464e6";
const icon3 = "https://www.figma.com/api/mcp/asset/80306d94-f42b-4e01-8239-643db5134770";

export default function MobileFeatures() {
  return (
    <div className="mobile-features">
      <div className="feature-card-mobile">
        <img src={icon1} alt="" />
        <h3>Продвинутый поиск</h3>
        <p>Настраиваемые фильтры по зарплате, опыту, графику работы</p>
      </div>
      <div className="feature-card-mobile">
        <img src={icon2} alt="" />
        <h3>Массовая подача заявок</h3>
        <p>Отправляйте резюме сразу в несколько компаний</p>
      </div>
      <div className="feature-card-mobile">
        <img src={icon3} alt="" />
        <h3>Персональная аналитика</h3>
        <p>Отслеживайте статистику откликов и предложений</p>
      </div>
    </div>
  );
}
