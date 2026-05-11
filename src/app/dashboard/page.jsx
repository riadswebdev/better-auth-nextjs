import { auth } from "@/lib/auth";
import { headers } from "next/headers";


const DashboardPage = async() => {
    const session = await auth.api.getSession({
        headers: await headers()
    });

    const user = session?.user;

    if(!user) {
        return (
            <div>
                Please login to view the dashboard.
                try 
            </div>
        );
    }       
           
    return (
        <div>
            dashboard
        </div>
    );
};

export default DashboardPage;