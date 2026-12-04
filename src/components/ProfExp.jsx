import { format } from "date-fns";

export default function ProfExp({ details, exp, setDetails }) {
  function onSubmitHandler(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newObj = { ...details };
    console.log(newObj);
    newObj.profExp.forEach((item) => {
      if (item.profId === exp.profId) {
        item.compName = formData.get("compName");
        item.posTitle = formData.get("posTitle");
        item.resp = formData.get("resp");
        item.startDate = formData.get("startDate");
        item.endDate = formData.get("endDate");
      }
    });
    setDetails(newObj);
    e.target.querySelector("fieldset").disabled = true;
    e.target.disabled = true;
    const submit = e.target.querySelector("button[type='submit']")
    submit.disabled = true;
  }
  function onEditClick(e){
    const form = e.target.parentNode.parentNode;
    form.querySelector("fieldset").disabled = false;
    const submit = form.querySelector("button[type='submit']")
    submit.disabled = false;
  }
  return (
    <form onSubmit={onSubmitHandler}>
      <fieldset>
        <label>
          Company Name*:
          <input type="text" name="compName" placeholder="Company name" required />
        </label>
        <label>
          Title of the position*:
          <input type="text" name="posTitle" placeholder="Position in company" required />
        </label>
        <label>
          From Date*:
          <input
            type="date"
            name="startDate"
            max={format(new Date(), "yyyy-MM-dd")}
            required
          />
        </label>
        <label>
          To Date*:
          <input
            type="date"
            name="endDate"
            max={format(new Date(), "yyyy-MM-dd")}
            required
          />
        </label>
        <label className="text-area">
          Your basic responsibilties:
          <textarea name="resp" rows={4} cols={20} placeholder="What was your job and what u achieved "/>
        </label>
      </fieldset>
      <div className="buttons">
        <button type="submit">Submit</button>
        <button type="button" onClick={onEditClick}>Edit</button>
      </div>
    </form>
  );
}
