import { useState, useEffect } from "react";
import "./App.css";

import imgSvg from "./assets/asset_3.svg";
import imgSvg1 from "./assets/asset_6.svg";
import imgSvg2 from "./assets/asset_9.svg";
import imgSvg3 from "./assets/asset_10.svg";
import imgSvg4 from "./assets/asset_11.svg";
import imgH66 from "./assets/asset_12.png";
import imgSvg5 from "./assets/asset_13.svg";
import imgH86 from "./assets/asset_14.png";
import imgSvg6 from "./assets/asset_15.svg";
import imgSvg7 from "./assets/asset_16.svg";
import imgSvg8 from "./assets/asset_17.svg";
import imgSvg9 from "./assets/asset_18.svg";
import imgSvg10 from "./assets/asset_19.svg";
import imgH125 from "./assets/asset_20.png";
import imgSvg11 from "./assets/asset_21.svg";
import imgSvg12 from "./assets/asset_22.svg";
import imgSvg13 from "./assets/asset_24.svg";
import imgSvg14 from "./assets/asset_25.svg";
import imgSvg15 from "./assets/asset_26.svg";
import imgSvg16 from "./assets/asset_27.svg";

import MobileHeader from "./MobileHeader";
import MobileHero from "./MobileHero";
import MobileFeatures from "./MobileFeatures";
import MobileProfessionalTools from "./MobileProfessionalTools";
import MobilePopularDirections from "./MobilePopularDirections";
import MobileEarlyAccess from "./MobileEarlyAccess";
import MobileFooter from "./MobileFooter";

export default function DesignAModernCleanJobSearchServiceLandingPageKeyFeaturesAdvancedSearchCustomFiltersAnalyticsDashboardMassApplicationSystemCvCreatorTelegramBotIntegrationAndWaitlistSignupResponsiveProfessionalUserFriendlyInterfaceForHhRu() {
  const [searchQuery, setSearchQuery] = useState("");
  const [location, setLocation] = useState("");
  const [email, setEmail] = useState("");
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);


  const handleSearch = () => {
    alert(`Searching for "${searchQuery}" in "${location}"`);
  };

  const handleJoinWaitlist = () => {
    alert(`Email "${email}" has been added to the waitlist`);
  };

  return (
    <div className="main-container">
      {isMobile ? (
        <>
          <MobileHeader />
          <MobileHero />
          <MobileFeatures />
          <MobileProfessionalTools />
          <MobilePopularDirections />
          <MobileEarlyAccess />
          <MobileFooter />
        </>
      ) : (
        <>
          <div className="header">
            <div className="logo">
              <img alt="logo" src={imgSvg} />
              <p>JobMatch</p>
            </div>
            <div className="nav">
              <p>Поиск работы</p>
              <p>Создать резюме</p>
              <p>Для работодателей</p>
              <p>Аналитика</p>
            </div>
            <div className="auth-buttons">
              <button className="login-button">Войти</button>
              <button className="register-button">Регистрация</button>
            </div>
          </div>
          <div className="hero">
            <h1>Найдите работу мечты</h1>
            <p>Умный поиск вакансий с продвинутыми фильтрами и массовой рассылкой</p>
            <div className="search-bar">
              <div className="search-input">
                <img alt="search icon" src={imgSvg1} />
                <input
                  type="text"
                  placeholder="Должность или ключевые слова"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <div className="location-input">
                <img alt="location icon" src={imgSvg2} />
                <input
                  type="text"
                  placeholder="Город"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>
              <button className="search-button" onClick={handleSearch}>
                Найти вакансии
              </button>
            </div>
            <div className="stats">
              <div className="stat-item">
                <p className="stat-number">150,000+</p>
                <p className="stat-label">активных вакансий</p>
              </div>
              <div className="stat-item">
                <p className="stat-number">50,000+</p>
                <p className="stat-label">компаний</p>
              </div>
              <div className="stat-item">
                <p className="stat-number">2,000,000+</p>
                <p className="stat-label">успешных трудоустройств</p>
              </div>
            </div>
          </div>
          <div className="features">
            <div className="feature-card">
              <img alt="feature icon" src={imgSvg3} />
              <h3>Продвинутый поиск</h3>
              <p>Настраиваемые фильтры по зарплате, опыту, графику работы</p>
            </div>
            <div className="feature-card">
              <img alt="feature icon" src={imgSvg4} />
              <h3>Массовая подача заявок</h3>
              <p>Отправляйте резюме сразу в несколько компаний</p>
            </div>
            <div className="feature-card">
              <img alt="feature icon" src={imgH66} />
              <h3>Персональная аналитика</h3>
              <p>Отслеживайте статистику откликов и предложений</p>
            </div>
          </div>
          <div className="professional-tools">
            <div className="tools-text">
              <h2>Профессиональные инструменты</h2>
              <div className="tool-item">
                <img alt="tool icon" src={imgSvg5} />
                <div>
                  <h4>Конструктор резюме</h4>
                  <p>Создавайте профессиональные резюме за несколько минут</p>
                </div>
              </div>
              <div className="tool-item">
                <img alt="tool icon" src={imgH86} />
                <div>
                  <h4>Оценка конкурентности</h4>
                  <p>Узнайте, как ваше резюме выглядит на фоне других кандидатов</p>
                </div>
              </div>
              <div className="tool-item">
                <img alt="tool icon" src={imgSvg6} />
                <div>
                  <h4>Рекомендации по улучшению</h4>
                  <p>Получите советы по улучшению вашего профиля</p>
                </div>
              </div>
              <div className="tool-item">
                <img alt="tool icon" src={imgSvg7} />
                <div>
                  <h4>Уведомления в Telegram</h4>
                  <p>Мгновенные уведомления о новых вакансиях и ответах</p>
                </div>
              </div>
            </div>
            <div className="tools-image">
              {/* Placeholder for the image */}
            </div>
          </div>
          <div className="popular-directions">
            <h2>Популярные направления</h2>
            <div className="directions-grid">
              <div className="direction-item">
                <img alt="direction icon" src={imgSvg8} />
                <p>IT и разработка</p>
              </div>
              <div className="direction-item">
                <img alt="direction icon" src={imgSvg9} />
                <p>Продажи</p>
              </div>
              <div className="direction-item">
                <img alt="direction icon" src={imgSvg10} />
                <p>Маркетинг</p>
              </div>
              <div className="direction-item">
                <img alt="direction icon" src={imgH125} />
                <p>Финансы</p>
              </div>
              <div className="direction-item">
                <img alt="direction icon" src={imgSvg11} />
                <p>Административный персонал</p>
              </div>
              <div className="direction-item">
                <img alt="direction icon" src={imgSvg8} />
                <p>HR</p>
              </div>
              <div className="direction-item">
                <img alt="direction icon" src={imgSvg12} />
                <p>Дизайн</p>
              </div>
              <div className="direction-item">
                <img alt="direction icon" src={imgSvg9} />
                <p>Производство</p>
              </div>
            </div>
          </div>
          <div className="early-access">
            <h2>Получите ранний доступ</h2>
            <p>Присоединитесь к списку ожидания для доступа к новым функциям</p>
            <div className="waitlist-form">
              <input
                type="email"
                placeholder="Ваш email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button onClick={handleJoinWaitlist}>Присоединиться</button>
            </div>
          </div>
          <div className="footer">
            <div className="footer-links">
              <div className="link-group">
                <h4>О компании</h4>
                <p>О нас</p>
                <p>Контакты</p>
                <p>Пресс-центр</p>
              </div>
              <div className="link-group">
                <h4>Соискателям</h4>
                <p>Поиск вакансий</p>
                <p>Создать резюме</p>
                <p>Помощь</p>
              </div>
              <div className="link-group">
                <h4>Работодателям</h4>
                <p>Разместить вакансию</p>
                <p>Поиск резюме</p>
                <p>Тарифы</p>
              </div>
              <div className="link-group">
                <h4>Полезное</h4>
                <p>Блог</p>
                <p>Аналитика рынка</p>
                <p>API</p>
              </div>
            </div>
            <div className="footer-bottom">
              <p>© 2024 JobMatch</p>
              <div className="social-icons">
                <img alt="social icon" src={imgSvg13} />
                <img alt="social icon" src={imgSvg14} />
                <img alt="social icon" src={imgSvg15} />
                <img alt="social icon" src={imgSvg16} />
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
