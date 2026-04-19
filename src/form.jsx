import React, {useState} from "react";
import "./form.css";

function ContactForm(){
    const [form, setForm] = useState({
        firstname:"",
        lastname:"",
        email_address:"",
        subject:"",
        Message:"",
        select:"",
        check:""
    });
    const privacy = "privacy policy"; 

    const handleChange = (e) => {
        const {name,value} = e.target;
        setForm((prev) => ({
            ...prev,
            [name]:value
        }));
    };
    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`Thanks ${form.firstname} ${form.lastname}! Your message has been received.`);
        console.log("Form submitted:", form);
    };

    return(
        <form onSubmit={handleSubmit} className="form">
            <div className="overall">
            <div className="div">
                <button className="contact_us">Contact us</button>
                <h2>Get in touch</h2>
                <p>We'll get back to you within 24 hours.</p>
            </div>

            <div className="sdiv">
            <div className="names">
            <label className="first">
                FIRST NAME
                <input
                placeholder="Ada"
                className="firstname"
                type="text"
                name="firstname"
                value={form.firstname}
                onChange={handleChange}
                required />
            </label>
            <br />
            <label className="last">
                LAST NAME
                <input
                placeholder="Lovelace"
                className="lastname"
                type="text"
                name="lastname"
                value={form.lastname}
                onChange={handleChange}
                required />
            </label>
            </div>
            <br />
            <label>
                EMAIL ADDRESS
                <input
                placeholder="ada@example.com"
                className="email"
                type="email"
                name="email_address"
                value={form.email_address}
                onChange={handleChange}
                required />
            </label>
            <br />
            <label className="subject">
                SUBJECT
                <select onChange={handleChange} className="dropdown" value={form.select} required>
                    <option value="select a topic">Select a topic...</option>
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Support">Support</option>
                    <option value="Partnerships">Partnerships</option>
                    <option value="Other">Other</option>
                </select>
            </label>
            <br />
            <label className="message">
                MESSAGE
                <textarea
                className="textarea"
                name="message"
                placeholder="Tell us what's on your mind..."
                value={form.message}
                onChange={handleChange}
                required                
                />
            </label>
            <br />
            <input
            className="check"
            type="checkbox"
            value="check"
            name="check"
            id="check"
            onChange={handleChange}
             />
            <label hmtlFor="check" onChange={handleChange} className="check">
                `I agree to the ${privacy} and terms of service.`
            </label>
            <br />
            <button type="submit" className="button">Send message</button>
            </div>
            </div>
        </form>
    );
}

export default ContactForm;