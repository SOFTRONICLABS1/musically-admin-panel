import React from 'react';
import {
  List,
  Datagrid,
  TextField,
  BooleanField,
  DateField,
  NumberField,
  Show,
  SimpleShowLayout,
  Edit,
  SimpleForm,
  TextInput,
  BooleanInput,
  SelectInput,
  NumberInput,
  required,
} from 'react-admin';

const contentTypeChoices = [
  { id: 'media_file', name: 'Media File' },
  { id: 'social_link', name: 'Social Link' },
  { id: 'notes_only', name: 'Notes Only' },
];

const accessTypeChoices = [
  { id: 'free', name: 'Free' },
  { id: 'subscribers_only', name: 'Subscribers Only' },
  { id: 'playlist_only', name: 'Playlist Only' },
];

export const ContentList = () => (
  <List>
    <Datagrid rowClick="show">
      <TextField source="id" />
      <TextField source="title" />
      <TextField source="signup_username" label="Created By" />
      <TextField source="content_type" />
      <TextField source="media_type" />
      <BooleanField source="is_public" />
      <TextField source="access_type" />
      <NumberField source="play_count" />
      <DateField source="created_at" />
    </Datagrid>
  </List>
);

export const ContentShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" />
      <TextField source="title" />
      <TextField source="signup_username" label="Created By" />
      <TextField source="description" />
      <TextField source="content_type" />
      <TextField source="media_type" />
      <TextField source="media_url" />
      <TextField source="social_url" />
      <TextField source="social_platform" />
      <BooleanField source="is_public" />
      <TextField source="access_type" />
      <NumberField source="tempo" />
      <NumberField source="play_count" />
      <NumberField source="avg_score" />
      <DateField source="created_at" />
      <DateField source="updated_at" />
    </SimpleShowLayout>
  </Show>
);

export const ContentEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="title" validate={[required()]} fullWidth />
      <TextInput source="description" multiline rows={4} fullWidth />
      <SelectInput source="content_type" choices={contentTypeChoices} />
      <TextInput source="media_type" />
      <TextInput source="media_url" fullWidth />
      <TextInput source="social_url" fullWidth />
      <TextInput source="social_platform" />
      <BooleanInput source="is_public" />
      <SelectInput source="access_type" choices={accessTypeChoices} />
      <NumberInput source="tempo" />
    </SimpleForm>
  </Edit>
);