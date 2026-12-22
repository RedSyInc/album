import { Datagrid, List, ShowButton, TextField, TextInput } from 'react-admin';

const filters = [
    <TextInput key="userId" label="User ID" source="userId" alwaysOn />,
];

export function AlbumList() {
    return (
        <List filters={filters}>
            <Datagrid rowClick="show" bulkActionButtons={false}>
                <TextField source="userId" label="User ID" />
                <TextField source="title" />
                <ShowButton label="View album" />
            </Datagrid>
        </List>
    );
}
