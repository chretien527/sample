import React, {useState} from "react";
import "./form.css";

function ContactForm() {
    const [formData, setFormData] = useState({
        name:"",
        email:"",
        message:""
    });

    const handleChange = (e) => {
        const {name, value} = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]:value
        }));
    };

const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:",formData);
    alert(`Thanks, ${formData.name}! Your message has been received.`);
};

return(
    <form onSubmit={handleSubmit} style={{maxWidth: "400px", margin: "auto"}}>
        <label>
            Name:
            <input 
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
         />
        </label>
        <br />

        <label>
            Email:
            <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required 
            />
        </label>
        <br />

        <label>
            Message:
            <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            />
        </label>
        <br />

        <button type="submit">  Submit</button>
    </form>
);
}

export default ContactForm;