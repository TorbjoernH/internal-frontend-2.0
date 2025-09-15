import logo from './assets/logo.png';
import './Header.css';

function Header() {
  return (
    <div className="Header">
      <header>
        <a href="https://trailblaze.dk/">
            <img src={logo} width="100" height="100" id="header_logo"/>
        </a>
        <h1 id="header_username">BRUGERNAVN</h1>
        <button type="button" id="header_logout_button">LOG UD</button>
      </header>
    </div>
  );
} 

export default Header;