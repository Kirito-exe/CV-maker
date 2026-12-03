import { useState } from "react";
import AddDetails from "./components/addDetails.jsx";
import "./styles/app.css";
import CvPage from "./components/cvPage.jsx";
function App() {
  const [details, setDetails] = useState({
    name: "",
    phnNo: "",
    email: "",
    about: "",
    eduExp: [
      {
        eduId: crypto.randomUUID(),
        schlName: "",
        studyTitle: "",
        dateOfStudy: "",
      },
    ],
    profExp: [{
        profId: crypto.randomUUID(),
        compName : "",
        posTitle : "",
        resp:"",
        startDate:"",
        endDate:"",
    }],
  });
  console.log(details);
  return (
    <main>
      <AddDetails
        details={details}
        setDetails={(value) => {
          setDetails(value);
        }}
      />
      <CvPage details={details} />
    </main>
  );
}

export default App;
