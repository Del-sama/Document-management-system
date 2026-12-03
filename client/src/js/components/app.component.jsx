import React, { Component } from 'react';
import { Router, Route, Switch } from 'react-router-dom';
import { browserHistory } from '../browserHistory';
import Index from './index.component';
import Login from './login.component';
import Signup from './signup.component';
import NotFound from './notfound.component';
import Dashboard from './dashboard/Index.component';
import ViewUser from './users/viewUser.component';
import EditUser from './users/editUser.component';
import EditUsersRole from './users/editUsersRole.component';


/**
 *
 *
 * @class App creates different component routes
 * @extends {Component}
 */
class App extends Component {

/**
 * renders the app component
 * @returns {void}
 * @memberOf App
 */
  render() {
    return (
      <Router history={browserHistory}>
        <Switch>
          <Route exact path='/app' component={Index} />
          <Route exact path='/app/login' component={Login} />
          <Route exact path='/app/signup' component={Signup} />
          <Route exact path='/app/dashboard' component={Dashboard} />
          <Route exact path='/app/profile' component={ViewUser} />
          <Route exact path='/app/profile/edit' component={EditUser} />
          <Route exact path='/app/user/role-edit' component={EditUsersRole} />
          <Route component={NotFound} />
        </Switch>
      </Router>
    );
  }
}

export default App;
