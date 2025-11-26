import './Home.css';
import './Menu.css';
import './Menu.js';
import logo from './EasyCucine.png'
function Home() {
  return (
    <div className="Home">
      <header className="Home-header">
        <img src={logo} className="Menu-logo" alt="logo" />
      </header>

      <div className="Home-content">
        <p>cc</p>
      </div>
    </div>
  );
}

export default Home;
