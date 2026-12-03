export default function EduExp({ exp, setDetails, details }) {
  function onSubmitHandler(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newObj = { ...details };
    console.log(newObj)
    newObj.eduExp.forEach((item) => {
      if (item.eduId === exp.eduId) {
        item.schlName = formData.get("schlName");
        item.studyTitle = formData.get("studyTitle");
        item.dateOfStudy = formData.get("dateOfStudy");
      }
    });
    setDetails(newObj)
  }
  return (
    <form onSubmit={onSubmitHandler}>
      <label>
        School Name*:
        <input type="text" name="schlName" required />
      </label>
        <label>
            Title of Study*:
        <input type="text" name="studyTitle" required />
        </label>
      <label>
        Date of study*:
        <input type="date" name="dateOfStudy" required />
      </label>
      <button type="submit">Submit</button>
    </form>
  );
}
