import React from 'react';
import './App.css';

import {
  BrowserRouter as Router,
  Switch,
  Route,
  Link,
  Redirect
} from "react-router-dom";

import Home from './Pages/Home';
import Navbar from './Components/NavMenu/Navbar'

function App() {
  return (
    <Router>
      <Navbar />
      <Switch>
        <Route path="/" exact>
          <Home />
        </Route>
        <Redirect to='/' />
      </Switch>
    </Router>
  );
}

export default App;
