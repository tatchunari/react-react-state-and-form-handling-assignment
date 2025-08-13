import { use, useState } from "react";

function ProductForm() {
  const [name, setName] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  // const [warning, setWarning] = useState("");
  const handleSubmit = (e) => {
     e.preventDefault();
    setSubmitted(true);

    if (
    !name.trim() ||
    !imageUrl.trim() ||
    !price ||
    !description.trim() ||
    !email.trim() ||
    !emailRegex.test(email)
  ) {
    return; // stop here if any field is invalid
  }
    
    const data = {
      name: name,
      price: price,
      image: imageUrl,
      description: description,
      email: email
    };

    alert(JSON.stringify(data, null, 2));
  }

  return (
    <form className="post-form" onSubmit={handleSubmit}>
      <h1>Create Product Form</h1>
      <div className="input-container">
        <label>
          Name
          <input
            id="name"
            name="name"
            type="text"
            value={name}
            placeholder="Enter name here"
            onChange={(e) => {setName(e.target.value)}}
          />
        </label>
        {submitted && !name.trim() && (
          <div className="input-warning">Name is required</div>
          )}
      </div>
      <div className="input-container">
        <label>
          Image Url
          <input
            id="image"
            name="image"
            type="text"
            value={imageUrl}
            placeholder="Enter image url here"
            onChange={(e) => {setImageUrl(e.target.value)}}
          />
        </label>
        {submitted && !imageUrl.trim() && (
          <div className="input-warning">Image Url is required</div>
          )}
      </div>
      <div className="input-container">
        <label>
          Price
          <input
            id="price"
            name="price"
            type="number"
            value={price}
            placeholder="Enter price here"
            onChange={(e) => {setPrice(e.target.value)}}
          />
        </label>
        {submitted && !price.trim() && (
          <div className="input-warning">Price is required</div>
          )}
      </div>
      <div className="input-container">
        <label>
          Description
          <textarea
            id="description"
            name="description"
            type="text"
            value={description}
            placeholder="Enter description here"
            onChange={(e) => {setDescription(e.target.value)}}
            rows={4}
            cols={30}
          />
        </label>
        {submitted && !description.trim() && (
          <div className="input-warning">Description is required</div>
          )}
      </div>
      <div className="input-container">
        <label>
          User's email
          <input
            id="email"
            name="email"
            type="email"
            value={email}
            placeholder="Enter your email here"
            onChange={(e) => {setEmail(e.target.value)}}
          />
        </label>
        {submitted && !email.trim() && (
          <div className="input-warning">Email is required</div>
          )}
        {submitted && email && !emailRegex.test(email) && (
          <div className="input-warning">Invalid Email format</div>
        )}
      </div>
      <div className="form-actions">
        <button type="submit">Create</button>
      </div>
    </form>
  );
}

export default ProductForm;
