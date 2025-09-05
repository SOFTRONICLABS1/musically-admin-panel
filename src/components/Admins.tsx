import React from 'react';
import {
  List,
  Datagrid,
  TextField,
  EmailField,
  BooleanField,
  DateField,
  Show,
  SimpleShowLayout,
  Edit,
  SimpleForm,
  TextInput,
  BooleanInput,
  SelectInput,
  Create,
  PasswordInput,
  required,
  email,
} from 'react-admin';

const roleChoices = [
  { id: 'super_admin', name: 'Super Admin' },
  { id: 'content_moderator', name: 'Content Moderator' },
  { id: 'user_manager', name: 'User Manager' },
  { id: 'analytics_viewer', name: 'Analytics Viewer' },
];

export const AdminList = () => (
  <List>
    <Datagrid rowClick="show">
      <TextField source="id" />
      <EmailField source="email" />
      <TextField source="username" />
      <TextField source="role" />
      <BooleanField source="is_active" />
      <DateField source="last_login" />
      <DateField source="created_at" />
    </Datagrid>
  </List>
);

export const AdminShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" />
      <EmailField source="email" />
      <TextField source="username" />
      <TextField source="role" />
      <BooleanField source="is_active" />
      <DateField source="last_login" />
      <DateField source="created_at" />
      <DateField source="updated_at" />
    </SimpleShowLayout>
  </Show>
);

export const AdminCreate = () => (
  <Create>
    <SimpleForm>
      <TextInput source="email" validate={[required(), email()]} fullWidth />
      <TextInput source="username" validate={[required()]} fullWidth />
      <PasswordInput source="password" validate={[required()]} fullWidth />
      <SelectInput source="role" choices={roleChoices} defaultValue="content_moderator" />
    </SimpleForm>
  </Create>
);

export const AdminEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="email" validate={[required(), email()]} fullWidth />
      <TextInput source="username" validate={[required()]} fullWidth />
      <SelectInput source="role" choices={roleChoices} />
      <BooleanInput source="is_active" />
    </SimpleForm>
  </Edit>
);