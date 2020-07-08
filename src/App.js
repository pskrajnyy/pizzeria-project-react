import React from 'react';
import {BrowserRouter, Switch, Route} from 'react-router-dom';

import MainLayout from './components/layout/MainLayout/MainLayout';
import Dashboard from './components/views/Dashboard/Dashboard';
import Login from './components/views/Login/Login';
import Tables from './components/views/Tables/Tables';
import TablesBooking from './components/views/TablesBooking/TablesBooking';
import TablesBookingNew from './components/views/TablesBookingNew/TablesBookingNew';
import TableEvents from './components/views/TableEvents/TableEvents';
import TableEventsNew from './components/views/TableEventsNew/TableEventsNew';
import Waiter from './components/views/Waiter/WaiterContainer';
import WaiterOrder from './components/views/WaiterOrder/WaiterOrder';
import WaiterOrderNew from './components/views/WaiterOrderNew/WaiterOrderNew';
import Kitchen from './components/views/Kitchen/Kitchen';
import {StylesProvider} from '@material-ui/styles';
import {createMuiTheme} from '@material-ui/core';
import {ThemeProvider} from '@material-ui/styles';
import {Provider} from 'react-redux';
import store from './redux/store';

const theme = createMuiTheme({
  palette: {
    primary: {main: '#2B4C6F'},
    secondary: {main: '#11cb5f'},
  },
});

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <StylesProvider injectFirst>
          <ThemeProvider theme={theme}>
            <MainLayout>
              <Switch>
                <Route exact path={`${process.env.PUBLIC_URL}/`} component={Dashboard}/>
                <Route exact path={process.env.PUBLIC_URL + '/login'} component={Login}/>
                <Route exact path={process.env.PUBLIC_URL + '/tables'} component={Tables}/>
                <Route exact path={process.env.PUBLIC_URL + '/tables/booking/:id'} component={TablesBooking}/>
                <Route exact path={process.env.PUBLIC_URL + '/tables/booking/new'} component={TablesBookingNew}/>
                <Route exact path={process.env.PUBLIC_URL + '/tables/events/:id'} component={TableEvents}/>
                <Route exact path={process.env.PUBLIC_URL + '/tables/events/new'} component={TableEventsNew}/>
                <Route exact path={process.env.PUBLIC_URL + '/waiter'} component={Waiter}/>
                <Route exact path={process.env.PUBLIC_URL + '/waiter/order/new'} component={WaiterOrderNew}/>
                <Route exact path={process.env.PUBLIC_URL + '/waiter/order/:id'} component={WaiterOrder}/>
                <Route exact path={process.env.PUBLIC_URL + '/kitchen'} component={Kitchen}/>
              </Switch>
            </MainLayout>
          </ThemeProvider>
        </StylesProvider>
      </BrowserRouter>
    </Provider>
  );
}

export default App;
