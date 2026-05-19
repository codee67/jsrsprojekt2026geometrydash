import React, { Component } from "react";
import "./Feedback.css";

export class Feedback extends Component {

    state = {
        username: "",
        level: "",
        mode: "",
        daily: ""
    };

    onSubmit = (e) => {
        e.preventDefault();
        console.log("Feedback submitted:", this.state.username, this.state.level, this.state.mode, this.state.daily);
    };

    render() {
        return (


            <div className="feedback">

                <h2>Geometry Dash Player Feedback</h2>

                {/* INTRO */}
                <div className="intro-box">

                    <h3>Why we collect this data</h3>

                    <p>
                        We are collecting player feedback to understand what aspects
                        of Geometry Dash players enjoy the most.
                    </p>

                    <p>
                        The goal is to analyze community trends and improve the game experience.
                    </p>

                </div>

                {/* STATS */}
                <div className="stats-box">

                    <h3>Community Statistics</h3>

                    <div className="stats-grid">

                        <div className="stat">
                            <h2>67%</h2>
                            <p>Like Wave Mode</p>
                        </div>

                        <div className="stat">
                            <h2>82%</h2>
                            <p>Enjoy Clubstep</p>
                        </div>

                        <div className="stat">
                            <h2>74%</h2>
                            <p>Play Daily</p>
                        </div>

                    </div>

                </div>

                {/* FORM */}
                <div className="feedback-card">

                    <form>

                        <input
                            type="text"
                            placeholder="Username"
                            value={this.state.username}
                            onChange={e => this.setState({ username: e.target.value })}
                        />

                        <input
                            type="text"
                            placeholder="Favorite level"
                            value={this.state.level}
                            onChange={e => this.setState({ level: e.target.value })}
                        />

                        <input
                            type="text"
                            placeholder="Favorite game mode"
                            value={this.state.mode}
                            onChange={e => this.setState({ mode: e.target.value })}
                        />

                        <input
                            type="text"
                            placeholder="Play daily? (Yes/No)"
                            value={this.state.daily}
                            onChange={e => this.setState({ daily: e.target.value })}
                        />

                        <button type="button" onClick={e => this.onSubmit(e)}>Submit</button>

                    </form>

                    {/* YOUR ANSWER */}
                    <div className="preview">

                        <h3>YOUR ANSWER</h3>

                        <p><b>Username:</b> {this.state.username}</p>
                        <p><b>Favorite Level:</b> {this.state.level}</p>
                        <p><b>Favorite Mode:</b> {this.state.mode}</p>
                        <p><b>Play daily?:</b> {this.state.daily}</p>

                    </div>

                </div>

            </div>
        );
    }
}

export default Feedback;