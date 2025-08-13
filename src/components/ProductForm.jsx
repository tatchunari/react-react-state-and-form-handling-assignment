import { useState } from "react";

function ProductForm() {
  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState({});

  function isEmailValid(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function validateForm() {
    const newErrors = {};

    const _name = name.trim();
    const _image = image.trim();
    const _price = price.toString().trim();
    const _description = description.trim();
    const _email = email.trim();

    if (!_name) newErrors.name = "Name is required.";
    if (!_image) newErrors.image = "Image is required.";

    if (!_price) {
      newErrors.price = "Price is required.";
    } else {
      const n = Number(_price);
      if (Number.isNaN(n)) newErrors.price = "Price is required.";
      else if (n < 0) newErrors.price = "Price cannot be less than 0.";
    }

    if (!_description) newErrors.description = "Description is required.";

    if (!_email) newErrors.email = "Email is required";
    else if (!isEmailValid(_email)) newErrors.email = "Invalid email format.";

    setErrors(newErrors);
    return Object.keys(newErrors).length;
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (validateForm() !== 0) return;

    const payload = {
      name: name.trim(),
      image: image.trim(),
      price: Number(price),
      description: description.trim(),
      email: email.trim(),
    };

    alert(JSON.stringify(payload));

    setName("");
    setImage("");
    setPrice("");
    setDescription("");
    setEmail("");
    setErrors({});
  }

  return (
    <form className="post-form" onSubmit={handleSubmit} noValidate>
      <h1>Create Product Form</h1>

      <div className="input-container">
        <label>
          Name
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter name here"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>
        {errors.name && <p className="error-message">{errors.name}</p>}
      </div>

      <div className="input-container">
        <label>
          Image Url
          <input
            id="image"
            name="image"
            type="text"
            placeholder="Enter image url here"
            value={image}
            onChange={(e) => setImage(e.target.value)}
          />
        </label>
        {errors.image && <p className="error-message">{errors.image}</p>}
      </div>

      <div className="input-container">
        <label>
          Price
          <input
            id="price"
            name="price"
            type="number"
            placeholder="Enter price here"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
        </label>
        {errors.price && <p className="error-message">{errors.price}</p>}
      </div>

      <div className="input-container">
        <label>
          Description
          <textarea
            id="description"
            name="description"
            placeholder="Enter description here"
            rows={4}
            cols={30}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </label>
        {errors.description && (
          <p className="error-message">{errors.description}</p>
        )}
      </div>

      <div className="input-container">
        <label>
          User's email
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email here"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        {errors.email && <p className="error-message">{errors.email}</p>}
      </div>

      <div className="form-actions">
        <button type="submit">Create</button>
      </div>
    </form>
  );
}

export default ProductForm;
