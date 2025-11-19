

import { getServerSession } from "@/lib/get-session";


const About = async() => {
    const session = await getServerSession()
    console.log(session)
    return (
        <div>
       abut
        </div>
    );
};

export default About;