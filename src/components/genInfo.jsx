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
  }
  return (
    <div>
      <h2>General Information</h2>
      <form onSubmit={onSubmitHandler}>
        <label>
          Name: <input name="name" type="text" required />
        </label>
        <label>
          Phone No:{" "}
          <input
            name="phnNo"
            type="tel"
            maxLength={10}
            minLength={10}
            required
          />
        </label>
        <label>
          Email address: <input name="email" type="email" required />
        </label>
        <label className="text-area">
          Something about urself:
          <textarea name="about" rows={4} cols={20} />
        </label>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
