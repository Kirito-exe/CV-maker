import GenInfo from "./genInfo.jsx";
import "../styles/addDetails.css";
import EduExp from "./eduExp.jsx";
export default function AddDetails({ details, setDetails }) {
  function onClickAddEdu() {
    const newObj = { ...details };
    newObj.eduExp.push({ eduId: crypto.randomUUID() });
    setDetails(newObj);
  }
  return (
    <section className="sidebar">
      <GenInfo
        details={details}
        setDetails={(value) => {
          setDetails(value);
        }}
      />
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
        <button onClick={onClickAddEdu}>Add Education experience</button>
      </section>
    </section>
  );
}
