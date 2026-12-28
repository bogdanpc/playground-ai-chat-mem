import AppRoutes from '@/routes';
import { BrowserRouter as Router } from "react-router";

import './App.css';

function App() {

  return (
    <Router>
      <AppRoutes />
    </Router>
  )
}

export default App;
