import './App.css';
import { BrowserRouter } from 'react-router-dom';

import AnimatedRoutes from './components/AnimatedRoutes';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        {/* You can add a Navbar or Header component here if it needs to be on every page */}
        <AnimatedRoutes />
      </BrowserRouter>

    </div>
  );
}

export default App;