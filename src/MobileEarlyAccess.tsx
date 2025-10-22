import React from 'react';
import './MobileEarlyAccess.css';

export default function MobileEarlyAccess() {
  return (
    <div className="mobile-early-access">
      <h2>Получите ранний доступ</h2>
      <p>Присоединитесь к списку ожидания для доступа к новым функциям</p>
      <div className="waitlist-form-mobile">
        <input type="email" placeholder="Ваш email" />
        <button>Присоединиться</button>
      </div>
    </div>
  );
}
