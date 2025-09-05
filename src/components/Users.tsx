import React from 'react';
import {
  List,
  Datagrid,
  TextField,
  EmailField,
  BooleanField,
  DateField,
  NumberField,
  Show,
  SimpleShowLayout,
  FunctionField,
} from 'react-admin';

export const UserList = () => (
  <List>
    <Datagrid rowClick="show">
      <TextField source="id" />
      <EmailField source="email" />
      <TextField source="username" />
      <TextField source="gender" />
      <BooleanField source="is_verified" />
      <TextField source="subscription_tier" />
      <NumberField source="total_subscribers" />
      <NumberField source="total_content_created" />
      <DateField source="created_at" />
    </Datagrid>
  </List>
);

export const UserShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" />
      <EmailField source="email" />
      <TextField source="username" />
      <TextField source="signup_username" />
      <TextField source="gender" />
      <TextField source="phone_number" />
      <TextField source="country_code" />
      <TextField source="bio" />
      <TextField source="profile_image_url" />
      <FunctionField 
        source="instruments_taught" 
        render={(record: any) => 
          record.instruments_taught ? record.instruments_taught.join(', ') : 'None'
        }
      />
      <NumberField source="years_of_experience" />
      <TextField source="teaching_style" />
      <TextField source="location" />
      <BooleanField source="is_verified" />
      <TextField source="subscription_tier" />
      <NumberField source="total_subscribers" />
      <NumberField source="total_content_created" />
      <DateField source="created_at" />
    </SimpleShowLayout>
  </Show>
);