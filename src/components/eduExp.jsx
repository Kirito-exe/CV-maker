import { format } from "date-fns";

export default function EduExp({ exp, setDetails, details }) {
  function onSubmitHandler(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newObj = { ...details };
    console.log(newObj);
    newObj.eduExp.forEach((item) => {
      if (item.eduId === exp.eduId) {
        item.schlName = formData.get("schlName");
        item.studyTitle = formData.get("studyTitle");
        item.dateOfStudy = formData.get("dateOfStudy");
      }
    });
    setDetails(newObj);
    e.target.querySelector("fieldset").disabled = true;
    const submit = e.target.querySelector("button[type='submit']")
    submit.disabled = true;
  }
  function onEditClick(e){
    const form = e.target.parentNode.parentNode;
    const submit = form.querySelector("button[type='submit']")
    form.querySelector("fieldset").disabled = false;
    submit.disabled = false;
  }
  return (
    <form onSubmit={onSubmitHandler}>
      <fieldset>
        <label>
          School Name*:
          <input type="text" name="schlName" placeholder="Your school/College" required />
        </label>
        <label>
          Title of Study*:
          <input type="text" name="studyTitle" placeholder="Degree pursued" required />
        </label>
        <label>
          Date of study*:
          <input
            type="date"
            name="dateOfStudy"
            max={format(new Date(), "yyyy-MM-dd")}
            required
          />
        </label>
      </fieldset>
      <div className="buttons">
        <button type="submit">Submit</button>
        <button type="button" onClick={onEditClick}>Edit</button>
      </div>
    </form>
  );
}
