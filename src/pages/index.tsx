import dynamic from 'next/dynamic';
import Head from 'next/head';
import { AppFallback } from '@/components/AppFallback/AppFallback';

const AdminApp = dynamic(
    () => import('@/components/AdminApp/AdminApp'),
    {
        ssr: false,
        loading: AppFallback,
    }
);

export default function IndexPage() {
    return (
        <>
            <Head>
                <title>Album</title>
            </Head>
            <AdminApp />
        </>
    );
}
