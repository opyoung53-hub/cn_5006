
import { useState, useEffect } from "react";

function EmployeeCount() {

    const [totalEmployees, setTotalEmployees] = useState(0);

    // for fetching all employees
    const handleFetch = async () => {

        try {
            const response = await fetch(
                 "https://laughing-space-chainsaw-6vppr76gp4x4frv5v-5000.app.github.dev/api/persons/countEmployees"
            );

            const data = await response.json();

            if (response.ok) {

                setTotalEmployees(data.length);
                console.log(data);

            } else {

                alert("Failed to fetch employees");

                console.error(data);

            }

        } catch (error) {

            alert("Unable to connect to server");

            console.error(error);

        }
    };

    // fetch data when component loads
    useEffect(() => {
        handleFetch();
    }, []);

    // return the component visual
    return (
        <div>
            <h2>Total Employees: {totalEmployees}</h2>
        </div>
    );

}

// must export it
export default EmployeeCount;
