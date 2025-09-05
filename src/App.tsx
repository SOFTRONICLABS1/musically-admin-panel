import React from 'react';
import { Admin, Resource, ListGuesser, EditGuesser, ShowGuesser } from 'react-admin';
import { dataProvider } from './dataProvider';
import { authProvider } from './authProvider';

const App = () => (
  <Admin
    dataProvider={dataProvider}
    authProvider={authProvider}
    title="Musically Admin Panel"
  >
    {/* Standard CRUD Resources */}
    <Resource
      name="users"
      list={ListGuesser}
      show={ShowGuesser}
      options={{ label: 'Users' }}
    />
    
    <Resource
      name="content"
      list={ListGuesser}
      show={ShowGuesser}
      edit={EditGuesser}
      options={{ label: 'Content' }}
    />
    
    <Resource
      name="admins"
      list={ListGuesser}
      show={ShowGuesser}
      create={EditGuesser}
      edit={EditGuesser}
      options={{ label: 'Admin Users' }}
    />
  </Admin>
);

export default App;
