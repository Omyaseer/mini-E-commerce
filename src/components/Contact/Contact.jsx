import { useState, useRef } from "react";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const nameref = useRef();
  const emailref = useRef();
  const [success, setSuccess] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const onlyChars = /^[A-Za-z]+(?: [A-Za-z]+)*$/;
    if (!onlyChars.test(name)) {
      setError("Please enter a valid name");
      nameref.current.focus();
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      setError("Please enter a valid email address");
      emailref.current.focus();
      return;
    }

    if (message.trim() === "") {
      setError("Please enter your message");
      return;
    }

    setSuccess("Your message has been sent successfully! 🎉");

    setName("");
    setEmail("");
    setMessage("");
    setError("");
  }

  return (
    <div className="container m-auto ">
      <div className="flex container  justify-center items-center gap-7 flex-col m-auto">
        <h1 className="text-center text-3xl font-bold">
          Need help? Contact us
        </h1>
        <form
          onSubmit={handleSubmit}
          className=" form1 p-2 w-fit flex flex-col gap-6 border-0"
        >
          <input
            type="text"
            ref={nameref}
            value={name}
            className="form-control cyber-input mb-3 border-0 border-bottom p-3  border-black"
            placeholder="Enter Your Name"
            onChange={(e) => {
              setName(e.target.value);
            }}
          />

          <input
            type="email"
            ref={emailref}
            value={email}
            className="form-control cyber-input mb-3 border-0 border-bottom p-3  border-black"
            placeholder="Emter a Valid Email Address"
            onChange={(e) => {
              setEmail(e.target.value);
            }}
          />

          <div>
            <textarea
              className="form-control cyber-input mb-3 border-0 border-bottom p-3  border-black"
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
              }}
              rows="4"
              cols="50"
              placeholder="Enter Your Message"
            ></textarea>
          </div>

          <button
            type="submit"
            className="cyber-button glow px-7 py-3.5 fw-bolder text-white"
          >
            Send Message
          </button>
          {error && <p className="text-danger fw-bold mb-3 mt-4">{error}</p>}
          {success && (
            <p className="text-success fw-bold mb-3 mt-4">{success}</p>
          )}
        </form>
      </div>
    </div>
  );
}

export default Contact;
