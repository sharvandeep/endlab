import React, { useState } from "react";
export default function App() {
    const [step, setStep] = useState(1);
    const [form, setForm] = useState({ name: "", email: "" });

    const next = () => setStep((s) => Math.min(2, s + 1));
    const back = () => setStep((s) => Math.max(1, s - 1));
    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    return (
        <div>

            {step === 1 ? (
                <div>
                    <h1>Step 1 — Enter details</h1>
                        <input name="name" value={form.name} onChange={handleChange} />
                    
                        <input name="email" value={form.email} onChange={handleChange} />
                </div>
            ) : (
                <div>
                    <h2>details</h2>
                    <p><strong>Name:</strong> {form.name }</p>
                    <p><strong>Email:</strong> {form.email }</p>
                </div>
            )}
                <button onClick={back} disabled={step === 1}>Back</button>
                <button onClick={next} disabled={step === 2}>Next</button>
            
        </div>
    );
}
