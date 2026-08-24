import React from 'react';
import { Route, NavLink, Switch, Redirect } from 'react-router-dom';
import Animation1 from './animation1/Placeholder';
import Animation2 from './animation2/Placeholder';
import Animation3 from './animation3/Placeholder';

export default function App() {
  return (
    <div style={{ padding: 20 }}>
      <nav style={{ marginBottom: 12 }}>
        <NavLink to="/a1" style={{ marginRight: 12 }} activeStyle={{ fontWeight: 'bold' }}>Animation 1</NavLink>
        <NavLink to="/a2" style={{ marginRight: 12 }} activeStyle={{ fontWeight: 'bold' }}>Animation 2</NavLink>
        <NavLink to="/a3" activeStyle={{ fontWeight: 'bold' }}>Animation 3</NavLink>
      </nav>

      <Switch>
        <Route path="/a1" component={Animation1} />
        <Route path="/a2" component={Animation2} />
        <Route path="/a3" component={Animation3} />
        <Redirect to="/a1" />
      </Switch>
    </div>
  );
}
