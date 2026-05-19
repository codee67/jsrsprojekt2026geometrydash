import "./Home.css";
import gd1 from "../images/gd1.jpg";

function Home() {
    return (
        <div className="home">

            {/* HERO SECTION */}
            <div className="hero">

                <div className="hero-text">

                    <h1>Geometry Dash</h1>

                    <h3>Jump. Fly. Survive.</h3>

                    <p>
                        Experience one of the most iconic rhythm-based platformer
                        games ever created. Test your reflexes, timing and memory
                        through intense levels synchronized perfectly with music.
                    </p>

                    <a href="https://geometrydash.wiki.gg/">

                        <button className="hero-btn">
                            Visit the official wiki website
                        </button>

                    </a>

                </div>
                <div className="hero-under-text">
                    <a href="https://www.geometrydash.com/"><img src={gd1} alt="Geometry Dash" className="hero-image" /></a>
                    <p >Click the picture to play</p>
                </div>

            </div>

            {/* ABOUT SECTION */}
            <div className="page-section about-section">

                <h2>About The Game</h2>

                <p>
                    Geometry Dash is a fast-paced rhythm platformer developed by
                    RobTop Games. Released in 2013, the game quickly became famous
                    for its difficult gameplay, energetic soundtrack and creative
                    level editor.
                </p>

                <p>
                    Players must jump, fly and react at the perfect moment while
                    avoiding spikes, traps and dangerous obstacles. Even the
                    smallest mistake sends the player back to the beginning.
                </p>

            </div>

            {/* STATS SECTION */}
            <div className="page-section stats-section">

                <div className="stat-box">
                    <h1>100M+</h1>
                    <p>Downloads Worldwide</p>
                </div>

                <div className="stat-box">
                    <h1>20+</h1>
                    <p>Official Levels</p>
                </div>

                <div className="stat-box">
                    <h1>Millions</h1>
                    <p>User Created Levels</p>
                </div>

            </div>

            {/* FEATURES SECTION*/}
            <div className="page-section features">

                <h2>Main Features</h2>

                <div className="feature-grid">

                    <div className="feature-card">

                        <h3>Rhythm Gameplay</h3>

                        <p>
                            Every movement matches the soundtrack creating smooth,
                            exciting and satisfying gameplay.
                        </p>

                    </div>

                    <div className="feature-card">

                        <h3>Extreme Difficulty</h3>

                        <p>
                            Levels become increasingly difficult and challenge
                            players to improve their timing and reflexes.
                        </p>

                    </div>

                    <div className="feature-card">

                        <h3>Level Editor</h3>

                        <p>
                            Create custom levels with music, decorations and
                            advanced gameplay mechanics.
                        </p>

                    </div>

                    <div className="feature-card">

                        <h3>Online Community</h3>

                        <p>
                            Millions of players create, share and compete on
                            custom-made levels every day.
                        </p>

                    </div>

                </div>

            </div>

            {/* DIFFICULTY SECTION */}
            <div className="page-section difficulty-section">

                <h2>Difficulty System</h2>

                <div className="difficulty-grid">

                    <div className="difficulty-card easy">

                        <h3>Easy</h3>

                        <p>
                            Beginner-friendly levels focused on simple jumping and timing.
                        </p>

                    </div>

                    <div className="difficulty-card normal">

                        <h3>Normal</h3>

                        <p>
                            Introduces more challenging obstacles and faster gameplay.
                        </p>

                    </div>

                    <div className="difficulty-card hard">

                        <h3>Hard</h3>

                        <p>
                            Requires strong reflexes and better memorization skills.
                        </p>

                    </div>

                    <div className="difficulty-card demon">

                        <h3>Demon</h3>

                        <p>
                            The hardest difficulty category designed for expert players.
                        </p>

                    </div>

                </div>

            </div>

            {/* GAME MODES SECTION */}
            <div className="page-section modes-section">

                <h2>Gameplay Modes</h2>

                <div className="modes-list">

                    <span>Cube</span>
                    <span>Ship</span>
                    <span>Ball</span>
                    <span>UFO</span>
                    <span>Wave</span>
                    <span>Robot</span>
                    <span>Spider</span>

                </div>

            </div>

            {/* MUSIC SECTION */}
            <div className="page-section music-section">

                <h2>Music & Soundtracks</h2>

                <p>
                    Music is one of the most important parts of Geometry Dash.
                    Every level is synchronized with electronic music which helps
                    players react to obstacles and memorize difficult patterns.
                </p>

                <p>
                    Popular artists featured in the game include:
                </p>

                <div className="artist-list">

                    <span>DJVI</span>
                    <span>Waterflame</span>
                    <span>F-777</span>
                    <span>MDK</span>
                    <span>ForeverBound</span>

                </div>

            </div>

            {/* COMMUNITY SECTION */}
            <div className="page-section community-section">

                <h2>Global Community</h2>

                <p>
                    Geometry Dash has one of the most active gaming communities
                    in the world. Players create impossible challenges, compete
                    in demon levels and share creative designs online.
                </p>

                <p>
                    Streamers, YouTubers and creators continue pushing the limits
                    of what is possible inside the game.
                </p>

            </div>

            {/* WHY PLAYERS LOVE IT SECTION */}
            <div className="page-section why-section">

                <h2>Why Players Love Geometry Dash</h2>

                <div className="why-grid">

                    <div className="why-card">

                        <h3>Fast Gameplay</h3>

                        <p>
                            The game is quick, intense and keeps players focused constantly.
                        </p>

                    </div>

                    <div className="why-card">

                        <h3>Creativity</h3>

                        <p>
                            Players can create almost anything using the level editor.
                        </p>

                    </div>

                    <div className="why-card">

                        <h3>Competitive Community</h3>

                        <p>
                            Completing difficult levels brings prestige and recognition.
                        </p>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Home;