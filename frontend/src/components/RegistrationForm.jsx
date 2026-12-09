
import React, { useEffect, useState } from "react";

const emptyForm = {
    student_id: "",
    student_name: "",
    email: "",
    event_name: "",
    event_category: ""
};

function RegistrationForm({ isOpen, onClose, onSubmit, editingData }) {
    const [form, setForm] = useState(emptyForm);

    useEffect(() => {
        setForm(editingData || emptyForm);
    }, [editingData, isOpen]);

    if (!isOpen) return null;

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(form);
    };

    return (
        <div className="modal-overlay">
            <div className="modal">
                <h2>
                    {editingData ? "Update Registration" : "Add Registration"}
                </h2>

                <form onSubmit={handleSubmit}>

                    <label>Student ID</label>
                    <input
                        name="student_id"
                        value={form.student_id}
                        onChange={handleChange}
                        placeholder="Enter Student ID"
                        required
                    />

                    <label>Student Name</label>
                    <input
                        name="student_name"
                        value={form.student_name}
                        onChange={handleChange}
                        placeholder="Enter Student Name"
                        required
                    />

                    <label>Email</label>
                    <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="Enter Email"
                        required
                    />

                    <label>Event Name</label>
                    <select
                        name="event_name"
                        value={form.event_name}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select Event</option>
                        <option value="Hackathon">Hackathon</option>
                        <option value="Tech Fest">Tech Fest</option>
                        <option value="Coding Contest">Coding Contest</option>
                        <option value="Workshop">Workshop</option>
                        <option value="Cultural Fest">Cultural Fest</option>
                        <option value="Sports Meet">Sports Meet</option>
                    </select>

                    <label>Event Category</label>
                    <select
                        name="event_category"
                        value={form.event_category}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select Category</option>
                        <option value="Technical">Technical</option>
                        <option value="Cultural">Cultural</option>
                        <option value="Sports">Sports</option>
                        <option value="Workshop">Workshop</option>
                    </select>

                    <div className="form-actions">
                        <button type="button" onClick={onClose}>
                            Cancel
                        </button>

                        <button type="submit" className="primary-btn">
                            {editingData ? "Update" : "Register"}
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
}

export default RegistrationForm;
