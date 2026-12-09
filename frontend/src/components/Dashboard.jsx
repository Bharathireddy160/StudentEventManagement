
import React from "react";

function Dashboard({ counts }) {
    const total = counts.reduce(
        (sum, item) => sum + Number(item.participant_count), 0
    );

    return (
        <div className="dashboard">
            <h2>Event Registration Dashboard</h2>
            <p>Overview of student event participation.</p>

            <div className="count-grid">

                <div className="count-card">
                    <h3>Total Participants</h3>
                    <h1>{total}</h1>
                </div>

                {counts.map((item) => (
                    <div className="count-card" key={item.event_name}>
                        <h3>{item.event_name}</h3>
                        <h1>{item.participant_count}</h1>
                        <p>{item.event_category}</p>
                    </div>
                ))}

            </div>
        </div>
    );
}

export default Dashboard;
