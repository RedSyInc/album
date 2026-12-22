import {
    Show,
    SimpleShowLayout,
    TextField,
    ReferenceManyField,
    SingleFieldList,
    ImageField,
    ListButton,
    TopToolbar,
    Pagination,
} from 'react-admin';

const actions = (
    <TopToolbar>
        <ListButton label="Back" />
    </TopToolbar>
);

export const Photos: React.FC = () => (
    <Show actions={actions}>
        <SimpleShowLayout>
            <TextField source="title"/>
            <ReferenceManyField
                reference="photos"
                target="albumId"
                label="Photos"
                perPage={10}
                pagination={<Pagination/>}
            >
                <SingleFieldList linkType={false}>
                    <ImageField
                        source="thumbnailUrl"
                        title="title"
                        sx={{ '& img': { maxWidth: 100 } }}
                    />
                </SingleFieldList>
            </ReferenceManyField>
        </SimpleShowLayout>
    </Show>
);
