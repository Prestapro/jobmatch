import React from 'react';
import './MobileFooter.css';

const socialIcon1 = "https://www.figma.com/api/mcp/asset/e4c6f942-9776-472d-af5a-776b67f374de";
const socialIcon2 = "https://www.figma.com/api/mcp/asset/13bedf5d-ed95-45f2-930f-c1deccd83b66";
const socialIcon3 = "https://www.figma.com/api/mcp/asset/e7cab6ef-50f8-4be9-8511-ce927c6cc1be";
const socialIcon4 = "https://www.figma.com/api/mcp/asset/030806ff-5003-4674-a993-41e52e3050f6";

export default function MobileFooter() {
  return (
    <div className="mobile-footer">
      <div className="footer-links-mobile">
        <div className="link-group-mobile">
          <h4>О компании</h4>
          <p>О нас</p>
          <p>Контакты</p>
          <p>Пресс-центр</p>
        </div>
        <div className="link-group-mobile">
          <h4>Соискателям</h4>
          <p>Поиск вакансий</p>
          <p>Создать резюме</p>
          <p>Помощь</p>
        </div>
        <div className="link-group-mobile">
          <h4>Работодателям</h4>
          <p>Разместить вакансию</p>
          <p>Поиск резюме</p>
          <p>Тарифы</p>
        </div>
        <div className="link-group-mobile">
          <h4>Полезное</h4>
          <p>Блог</p>
          <p>Аналитика рынка</p>
          <p>API</p>
        </div>
      </div>
      <div className="footer-bottom-mobile">
        <p>© 2024 JobMatch</p>
        <div className="social-icons-mobile">
          <img src={socialIcon1} alt="" />
          <img src={socialIcon2} alt="" />
          <img src={socialIcon3} alt="" />
          <img src={socialIcon4} alt="" />
        </div>
      </div>
    </div>
  );
}
