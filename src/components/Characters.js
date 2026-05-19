import "./Characters.css";

import cube from "../images/cube.png";
import ship from "../images/ship.png";
import ball from "../images/ball.png";
import ufo from "../images/ufo.jpg";
import wave from "../images/wave.jpg";
import robot from "../images/robot.jpg";
import spider from "../images/spider.jpg";

function Characters() {

    const characters = [
        {
            name: "Cube",
            image: cube,
            desc: "The default Geometry Dash icon used in most gameplay sections."
        },
        {
            name: "Ship",
            image: ship,
            desc: "Allows flying through obstacles using gravity control."
        },
        {
            name: "Ball",
            image: ball,
            desc: "Changes gravity every time the player taps."
        },
        {
            name: "UFO",
            image: ufo,
            desc: "Jumps through the air in small boosts."
        },
        {
            name: "Wave",
            image: wave,
            desc: "One of the hardest modes requiring precise zig-zag movement."
        },
        {
            name: "Robot",
            image: robot,
            desc: "Jump height depends on how long the player holds."
        },
        {
            name: "Spider",
            image: spider,
            desc: "Teleports between surfaces instantly."
        }
    ];

    /* CHARACTER CARDS */
    let characterCards = [];

    for (let i = 0; i < characters.length; i++) {

        let character = characters[i];

        let card = (
            <div className="character-card" key={i}>

                <img
                    src={character.image}
                    alt={character.name}
                />

                <h2>{character.name}</h2>

                <p>{character.desc}</p>

            </div>
        );

        characterCards.push(card);
    }

    return (
        <div className="characters">

            <h1>Geometry Dash Game Modes</h1>

            <p className="characters-text">
                Geometry Dash features many unique gameplay modes that completely
                change how players interact with levels. Every mode introduces
                different mechanics, movement styles and challenges.
            </p>

            {/* CHARACTER GALLERY SECTION */}
            <div className="gallery">

                {characterCards}

            </div>

            {/* HOW GAME MODES WORK */}

            <div className="page-section modes-explained">

                <h2>How Game Modes Work</h2>

                <p>
                    Every game mode in Geometry Dash changes how the player
                    controls movement and reacts to obstacles.
                </p>

                <p>
                    During levels, portals instantly transform the player into
                    different modes creating fast-paced and unpredictable gameplay.
                </p>

            </div>

            {/* CUBE */}

            <div className="page-section mode-detail-card">

                <h2>Cube Mode</h2>

                <p>
                    Cube mode is the default gameplay style in Geometry Dash.
                    Players jump over spikes, gaps and dangerous obstacles while
                    following the rhythm of the music.
                </p>

                <p>
                    Even though Cube mode appears simple, later levels introduce
                    difficult timings, speed changes and complex jump patterns.
                </p>

            </div>

            {/* SHIP */}

            <div className="page-section mode-detail-card">

                <h2>Ship Mode</h2>

                <p>
                    Ship gameplay allows players to fly through narrow spaces
                    while controlling gravity. Holding makes the ship rise while
                    releasing causes it to fall.
                </p>

                <p>
                    Smooth movement and precision are extremely important because
                    small mistakes often lead to crashes.
                </p>

            </div>

            {/* BALL */}

            <div className="page-section mode-detail-card">

                <h2>Ball Mode</h2>

                <p>
                    Ball mode changes gravity every time the player taps.
                    Players must switch between surfaces while avoiding spikes
                    and traps.
                </p>

                <p>
                    Timing and rhythm are very important because incorrect
                    gravity changes can instantly fail a level.
                </p>

            </div>

            {/* UFO */}

            <div className="page-section mode-detail-card">

                <h2>UFO Mode</h2>

                <p>
                    UFO gameplay uses small jumps through the air instead of
                    smooth flying movement.
                </p>

                <p>
                    This mode often includes fast click patterns and difficult
                    timing sections that challenge player consistency.
                </p>

            </div>

            {/* WAVE */}

            <div className="page-section mode-detail-card">

                <h2>Wave Mode</h2>

                <p>
                    Wave mode is considered one of the hardest mechanics in
                    Geometry Dash because of its zig-zag movement style.
                </p>

                <p>
                    Players must use extremely precise clicks to survive tight
                    corridors and fast gameplay sections.
                </p>

            </div>

            {/* ROBOT */}

            <div className="page-section mode-detail-card">

                <h2>Robot Mode</h2>

                <p>
                    Robot mode changes jump height depending on how long the
                    player holds the button.
                </p>

                <p>
                    This creates more advanced movement mechanics and allows
                    level creators to design unique gameplay sections.
                </p>

            </div>

            {/* SPIDER */}

            <div className="page-section mode-detail-card">

                <h2>Spider Mode</h2>

                <p>
                    Spider mode instantly teleports between surfaces instead of
                    jumping normally.
                </p>

                <p>
                    Fast transitions and instant movement make Spider gameplay
                    exciting but difficult for beginners.
                </p>

            </div>

            {/* DIFFICULTY */}

            <div className="page-section difficulty-ranking">

                <h2>Game Mode Difficulty Ranking</h2>

                <div className="ranking-card">

                    <ol>
                        <li>Wave</li>
                        <li>Ship</li>
                        <li>Spider</li>
                        <li>Robot</li>
                        <li>Ball</li>
                        <li>UFO</li>
                        <li>Cube</li>
                    </ol>

                </div>

                <p>
                    Difficulty rankings vary between players depending on
                    experience and play style.
                </p>

            </div>

            {/* SPEED */}

            <div className="page-section speed-section">

                <h2>Fastest Gameplay Modes</h2>

                <p>
                    Wave and Ship gameplay become extremely difficult during
                    high-speed sections because players have less reaction time.
                </p>

                <p>
                    Many Extreme Demon levels use fast gameplay speeds to make
                    levels more intense and challenging.
                </p>

            </div>

            {/* TRANSITIONS */}

            <div className="page-section transition-section">

                <h2>Mode Transitions</h2>

                <p>
                    Geometry Dash uses portals to instantly switch between game
                    modes during gameplay.
                </p>

                <p>
                    Players must quickly adapt to different controls and movement
                    systems without losing concentration.
                </p>

            </div>

            {/* DUAL */}

            <div className="page-section dual-section">

                <h2>Dual Mode</h2>

                <p>
                    Dual gameplay controls two icons at the same time. Both icons
                    may move together or separately depending on the level design.
                </p>

                <p>
                    This mechanic is difficult because players must focus on
                    multiple movements simultaneously.
                </p>

            </div>

            {/* STRATEGIES */}

            <div className="page-section strategy-section">

                <h2>Strategies For Improvement</h2>

                <div className="strategy-card">

                    <h3>Wave Strategy</h3>

                    <p>
                        Small and controlled clicks help maintain stable movement
                        during difficult wave sections.
                    </p>

                </div>

                <div className="strategy-card">

                    <h3>Ship Strategy</h3>

                    <p>
                        Smooth flying movement is more important than fast
                        clicking during ship gameplay.
                    </p>

                </div>

                <div className="strategy-card">

                    <h3>Cube Strategy</h3>

                    <p>
                        Memorizing jump patterns improves consistency and timing.
                    </p>

                </div>

            </div>

            {/* COMMUNITY */}

            <div className="page-section community-opinions">

                <h2>Community Opinions</h2>

                <p>
                    Many experienced players consider Wave gameplay the ultimate
                    test of precision and reaction speed.
                </p>

                <p>
                    Casual players often enjoy Cube and UFO gameplay because
                    they are easier to learn and understand.
                </p>

            </div>

            {/* IMPORTANCE */}

            <div className="page-section importance-section">

                <h2>Why Game Modes Matter</h2>

                <p>
                    Game modes are one of the biggest reasons why Geometry Dash
                    feels unique and exciting even after many years.
                </p>

                <p>
                    Every mode introduces different movement mechanics and keeps
                    gameplay dynamic instead of repetitive.
                </p>

            </div>

        </div>
    );
}

export default Characters;