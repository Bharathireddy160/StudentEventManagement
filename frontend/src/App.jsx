
import React, { useEffect, useState } from "react";
import axios from "axios";

import Dashboard from "./components/Dashboard";
import RegistrationTable from "./components/RegistrationTable";
import RegistrationForm from "./components/RegistrationForm";

const API = "http://localhost:5000/api/registrations";

function App() {
    const [registrations, setRegistrations] = useState([]);
    const [counts, setCounts] = useState([]);
    const [filter, setFilter] = useState("All");

    const [isOpen, setIsOpen] = useState(false);
    const [editingData, setEditingData] = useState(null);

    // Fetch participants and event counts
    const fetchData = async () => {
        try {
            const [registrationResponse, countResponse] =
                await Promise.all([
                    axios.get(API),
                    axios.get(`${API}/counts`)
                ]);

            setRegistrations(registrationResponse.data);
            setCounts(countResponse.data);

        } catch (error) {
            console.error(error);
            alert("Unable to connect to backend!");
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    // Open registration form
    const handleAdd = () => {
        setEditingData(null);
        setIsOpen(true);
    };

    // Edit participant
    const handleEdit = (student) => {
        setEditingData(student);
        setIsOpen(true);
    };

    // Add or update participant
    const handleSubmit = async (formData) => {
        try {
            if (editingData) {
                await axios.put(
                    `${API}/${editingData.id}`,
                    formData
                );
                alert("Registration updated successfully!");
            } else {
                await axios.post(API, formData);
                alert("Student registered successfully!");
            }

            setIsOpen(false);
            setEditingData(null);

            await fetchData();

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Registration operation failed!"
            );
        }
    };

    // Delete participant
    const handleDelete = async (id) => {
        if (!window.confirm(
            "Are you sure you want to delete this registration?"
        )) {
            return;
        }

        try {
            await axios.delete(`${API}/${id}`);

            alert("Registration deleted successfully!");

            await fetchData();

        } catch (error) {
            alert("Unable to delete registration!");
        }
    };

    return (
        <div className="app">

            <header className="header">
                <div>
                    <h1>Student Event Management</h1>
                    <p>Student Registration Dashboard</p>
                </div>
            </header>

            <main className="container">

                <Dashboard counts={counts} />

                <RegistrationTable
                    registrations={registrations}
                    filter={filter}
                    setFilter={setFilter}
                    onAdd={handleAdd}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />

            </main>

            <RegistrationForm
                isOpen={isOpen}
                onClose={() => {
                    setIsOpen(false);
                    setEditingData(null);
                }}
                onSubmit={handleSubmit}
                editingData={editingData}
            />

        </div>
    );
}

export default App;
