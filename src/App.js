
import { useState } from "react";
function App() {

    const [students, setStudents] = useState([]);

    function register() {

        let name = document.getElementById("name").value;
        let roll = document.getElementById("roll").value;
        let email = document.getElementById("email").value;
        let branch = document.getElementById("branch").value;
        let mobile = document.getElementById("mobile").value;

        if (name === "" || roll === "" || email === "" || branch === "" || mobile === "") {
            alert("Please fill all fields");
            return;
        }

        let student = {
            name: name,
            roll: roll,
            email: email,
            branch: branch,
            mobile: mobile
        };

        setStudents([...students, student]);

        alert("Registration Successful");
    }

    return (
        <>
            <h2>Student Registration</h2>

            <input id="name" placeholder="Name" />
            <br /><br />

            <input id="roll" placeholder="Roll Number" />
            <br /><br />

            <input id="email" placeholder="Email" />
            <br /><br />

            <input id="branch" placeholder="Branch" />
            <br /><br />

            <input id="mobile" placeholder="Mobile" />
            <br /><br />

            <button onClick={register}>Register</button>

            <h3>Student Details</h3>

            <table border="1">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Roll Number</th>
                        <th>Email</th>
                        <th>Branch</th>
                        <th>Mobile</th>
                    </tr>
                </thead>

                <tbody>
                    {students.map((student, index) => (
                        <tr key={index}>
                            <td>{student.name}</td>
                            <td>{student.roll}</td>
                            <td>{student.email}</td>
                            <td>{student.branch}</td>
                            <td>{student.mobile}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    );
}

export default App;