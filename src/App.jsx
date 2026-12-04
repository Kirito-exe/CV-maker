import { useState } from "react";
import AddDetails from "./components/addDetails.jsx";
import "./styles/app.css";
import CvPage from "./components/cvPage.jsx";
function App() {
  const [details, setDetails] = useState({
    name: "[Your Name]",
    phnNo: "444-333-7777",
    email: "abc@xyz.com",
    about: " Fill important details about yourself",
    eduExp: [
      {
        eduId: crypto.randomUUID(),
        schlName: "[School Name]",
        studyTitle: "[Course] : [Course Details]",
        dateOfStudy: "2026-12-04",
      },
    ],
    profExp: [{
        profId: crypto.randomUUID(),
        compName : "[Company Name]",
        posTitle : "[Post in the company]",
        resp:"[Description of the job]",
        startDate:"2026-12-04",
        endDate:"2026-12-04",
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
