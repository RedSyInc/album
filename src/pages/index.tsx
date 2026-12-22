import {NextPage} from "next";
import dynamic from "next/dynamic";
import { AppFallback } from "@/components/AppFallback/AppFallback";

const AdminApp = dynamic(
    () => import("@/components/AdminApp/AdminApp"),
    {
        ssr: false,
        loading: AppFallback,
    }
);

const App: NextPage = () => <AdminApp/>;

export default App;
