import GenInfo from "./genInfo.jsx";
import "../styles/addDetails.css";
import EduExp from "./eduExp.jsx";
import ProfExp from "./ProfExp.jsx";
export default function AddDetails({ details, setDetails }) {
  function onClickAddEdu() {
    const newObj = { ...details };
    newObj.eduExp.push({ eduId: crypto.randomUUID() });
    setDetails(newObj);
  }
  function onClickAddProf() {
    const newObj = { ...details };
    newObj.profExp.push({ profId: crypto.randomUUID() });
    setDetails(newObj);
  }
  function onClickDeleteEdu(){
    const newObj = {...details};
    newObj.eduExp.pop();
    setDetails(newObj);
  }
  function onClickDeleteProf(){
    const newObj = {...details};
    newObj.profExp.pop();
    setDetails(newObj);
  }
  return (
    <section className="sidebar">
      <header>
        <h1>CV MAKER</h1>
        <h4>Fields marked with * are required</h4>
      </header>
      <hr/>
      <GenInfo
        details={details}
        setDetails={(value) => {
          setDetails(value);
        }}
      />
      <hr/>
      <section className="edu-info">
        <h2>Educational Information</h2>
        {details.eduExp.map((item) => (
          <EduExp
            key={item.eduId}
            details = {details}
            exp={item}
            setDetails={(value) => {
              setDetails(value);
            }}
          />
        ))}
        <div className="buttons">
          <button onClick={onClickAddEdu}>Add Education</button>
          <button onClick={onClickDeleteEdu}>Delete last added</button>
        </div>
      
      </section>
      <hr/>
      <section className="prof-info">
        <h2>Professional Experience</h2>
        {details.profExp.map((item) => (
          <ProfExp
            key={item.profId}
            details = {details}
            exp={item}
            setDetails={(value) => {
              setDetails(value);
            }}
          />
        ))}
        <div className="buttons">
          <button onClick={onClickAddProf}>Add more experience</button>
          <button onClick={onClickDeleteProf}>Delete last added</button>
        </div>
      </section>
    </section>
  );
}
