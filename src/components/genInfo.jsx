export default function GenInfo({ details, setDetails }) {
  function onSubmitHandler(e) {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const newDetails = {
      ...details,
      name: formData.get("name"),
      phnNo: formData.get("phnNo"),
      email: formData.get("email"),
      about: formData.get("about"),
    };
    console.log(newDetails);
    setDetails(newDetails);
    form.reset();
  }
  function onEditClick(){
    const name = document.querySelector("input[name='name']")
    name.value = details.name;
    const phnNo = document.querySelector("input[name='phnNo']")
    phnNo.value = details.phnNo;
    const email = document.querySelector("input[name='email']")
    email.value = details.email;
    const about = document.querySelector("textarea[name='about']")
    about.value = details.about;
  }
  return (
    <div>
      <h2>General Information</h2>
      <form onSubmit={onSubmitHandler}>
        <label>
          Name*: <input name="name" type="text" required/>
        </label>
        <label>
          Phone No*:
          <input
            name="phnNo"
            type="tel"
            maxLength={10}
            minLength={10}
            required
          />
        </label>
        <label>
          Email address*: <input name="email" type="email" required />
        </label>
        <label className="text-area">
          Something about urself:
          <textarea name="about" rows={4} cols={20} />
        </label>
        <div>
          <button type="submit">Submit</button>
          <button type="button" onClick={onEditClick}>Edit</button>
        </div>
      </form>
    </div>
  );
}
