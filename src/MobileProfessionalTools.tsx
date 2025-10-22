import React from 'react';
import './MobileProfessionalTools.css';

const icon1 = "https://www.figma.com/api/mcp/asset/e4c6f942-9776-472d-af5a-776b67f374de";
const icon2 = "https://www.figma.com/api/mcp/asset/13bedf5d-ed95-45f2-930f-c1deccd83b66";
const icon3 = "https://www.figma.com/api/mcp/asset/e7cab6ef-50f8-4be9-8511-ce927c6cc1be";
const icon4 = "https://www.figma.com/api/mcp/asset/030806ff-5003-4674-a993-41e52e3050f6";

export default function MobileProfessionalTools() {
  return (
    <div className="mobile-professional-tools">
      <h2>Профессиональные инструменты</h2>
      <div className="tool-card-mobile">
        <img src={icon1} alt="" />
        <div>
          <h4>Конструктор резюме</h4>
          <p>Создавайте профессиональные резюме за несколько минут</p>
        </div>
      </div>
      <div className="tool-card-mobile">
        <img src={icon2} alt="" />
        <div>
          <h4>Оценка конкурентности</h4>
          <p>Узнайте, как ваше резюме выглядит на фоне других кандидатов</p>
        </div>
      </div>
      <div className="tool-card-mobile">
        <img src={icon3} alt="" />
        <div>
          <h4>Рекомендации по улучшению</h4>
          <p>Получите советы по улучшению вашего профиля</p>
        </div>
      </div>
      <div className="tool-card-mobile">
        <img src={icon4} alt="" />
        <div>
          <h4>Уведомления в Telegram</h4>
          <p>Мгновенные уведомления о новых вакансиях и ответах</p>
        </div>
      </div>
    </div>
  );
}
