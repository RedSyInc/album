import jsonServerProvider from 'ra-data-json-server';
import { Admin, Resource, defaultTheme, type RaThemeOptions } from 'react-admin';
import { AlbumDetails } from '@/components/AlbumDetails/AlbumDetails';
import { AlbumList } from '@/components/AlbumList/AlbumList';

const dataProvider = jsonServerProvider('https://jsonplaceholder.typicode.com');

const darkTheme: RaThemeOptions = {
    ...defaultTheme,
    palette: { mode: 'dark' },
};

export default function AdminApp() {
    return (
        <Admin dataProvider={dataProvider} darkTheme={darkTheme} defaultTheme="dark">
            <Resource name="albums" list={AlbumList} show={AlbumDetails} />
        </Admin>
    );
}
