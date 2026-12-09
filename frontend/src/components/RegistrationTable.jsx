
import React from "react";

function RegistrationTable({
    registrations,
    filter,
    setFilter,
    onEdit,
    onDelete,
    onAdd
}) {
    const events = [...new Set(
        registrations.map((r) => r.event_name)
    )];

    const filtered = filter === "All"
        ? registrations
        : registrations.filter(
            (r) => r.event_name === filter
        );

    return (
        <div className="table-card">

            <div className="table-heading">
                <div>
                    <h2>Registered Participants</h2>
                    <p>Manage student event registrations</p>
                </div>

                <button className="primary-btn" onClick={onAdd}>
                    + Add Registration
                </button>
            </div>

            <div className="filter-section">
                <label>Filter by Event:</label>

                <select
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                >
                    <option value="All">All Events</option>

                    {events.map((event) => (
                        <option key={event} value={event}>
                            {event}
                        </option>
                    ))}
                </select>
            </div>

            <div className="table-responsive">
                <table>
                    <thead>
                        <tr>
                            <th>Student ID</th>
                            <th>Student Name</th>
                            <th>Email</th>
                            <th>Event Name</th>
                            <th>Event Category</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {filtered.length > 0 ? (
                            filtered.map((student) => (
                                <tr key={student.id}>
                                    <td>{student.student_id}</td>
                                    <td>{student.student_name}</td>
                                    <td>{student.email}</td>
                                    <td>{student.event_name}</td>
                                    <td>
                                        <span className="category">
                                            {student.event_category}
                                        </span>
                                    </td>

                                    <td>
                                        <button
                                            className="edit-btn"
                                            onClick={() => onEdit(student)}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className="delete-btn"
                                            onClick={() => onDelete(student.id)}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="6" className="empty">
                                    No participants found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <p className="table-count">
                Showing {filtered.length} participants
            </p>
        </div>
    );
}

export default RegistrationTable;
