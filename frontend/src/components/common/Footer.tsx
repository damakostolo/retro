import layoutStyles from '../../styles/layout.module.css';

export const Footer = () => (
  <footer className={layoutStyles.footer}>
    <div className={layoutStyles.footerInner}>
      <p>Retro Vault Portal</p>
      <span>Diploma-ready fullstack portal for retro game cataloging and access.</span>
    </div>
  </footer>
);
