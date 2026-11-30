function App() {

    function register() {
        alert("Registration Successful");
    }

    return (
        <>
            <h2>Student Registration</h2>

            <input placeholder="Name" />
            <br /><br />

            <input placeholder="Roll Number" />
            <br /><br />

            <input placeholder="Email" />
            <br /><br />

            <input placeholder="Branch" />
            <br /><br />

            <input placeholder="Mobile" />
            <br /><br />

            <button onClick={register}>Register</button>
        </>
    );
}

export default App;