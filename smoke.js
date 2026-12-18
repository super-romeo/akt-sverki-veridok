/* Комплект akty-sverki-kontragenty. Счётчики и форма заводятся основной сессией (П-84);
   до этого поля пусты и страница горит красной полосой. */
window.SMOKE = {
  KIT: "akty-sverki-kontragenty",
  METRIKA_ID: "114019387",
  GA_ON: false,  /* в России — только Метрика (П-84, 152-ФЗ) */
  GA4_ID: "",
  FORM_ID: "6b215042c45c072d8d9da28e",  /* Яндекс.Форма «сообщить о запуске», одно поле; после отправки — переход на pay.html?sent=1 */
  CONSENT_BANNER: false,  /* баннера нет — решение Владельца 06.10.2026 */
  WEBVISOR: true
};

/* Движок — общий, грузится страницей следом за этим файлом: https://super-romeo.github.io/smoki-base/v1/smoke-ru.js (СМ-23). */
