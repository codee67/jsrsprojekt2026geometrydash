import "./Levels.css";
import gd2 from "../images/gd2.jpg";
import stereomadness from "../images/stereomadness.jpg";
import backontrack from "../images/backontrack.jpg";
import polargeist from "../images/polargeist.jpg";
import dryout from "../images/dryout.png";
import baseafterbase from "../images/baseafterbase.jpg";
import cantletgo from "../images/cantletgo.jpg";
import jumper from "../images/jumper.jpg";
import timemachine from "../images/timemachine.jpg";
import cycles from "../images/cycles.jpg";
import xstep from "../images/xstep.jpg";
import clutterfunk from "../images/clutterfunk.jpg";
import theoryofeverything from "../images/theoryofeverything.png";
import electromanadventures from "../images/electromanadventures.png";
import clubstep from "../images/clubstep.png";
import electrodynamix from "../images/electrodynamix.png";
import hexagonforce from "../images/hexagonforce.png";
import blastprocessing from "../images/blastprocessing.png";
import theoryofeverything2 from "../images/theoryofeverything2.png";
import geometricaldominator from "../images/geometricaldominator.jpg";
import deadlocked from "../images/deadlocked.jpg";
import fingerdash from "../images/fingerdash.jpg";

function Levels({ featuredLevel }) {

    const levels = [
        {
            name: "Stereo Madness",
            difficulty: "Easy",
            desc: "The first official Geometry Dash level. Great for beginners and introduces jumping mechanics.",
            img: stereomadness
        },
        {
            name: "Back On Track",
            difficulty: "Easy",
            desc: "Introduces jump pads and slightly faster gameplay.",
            img: backontrack
        },
        {
            name: "Polargeist",
            difficulty: "Normal",
            desc: "Features invisible spikes and harder timing sections.",
            img: polargeist
        },
        {
            name: "Dry Out",
            difficulty: "Normal",
            desc: "Introduces gravity portals and upside-down gameplay.",
            img: dryout
        },
        {
            name: "Base After Base",
            difficulty: "Hard",
            desc: "A more rhythm-focused level with tighter jumps.",
            img: baseafterbase
        },
        {
            name: "Cant Let Go",
            difficulty: "Hard",
            desc: "Famous for difficult cube timings and memorization.",
            img: cantletgo
        },
        {
            name: "Jumper",
            difficulty: "Hard",
            desc: "Fast-paced level with many jump rings.",
            img: jumper
        },
        {
            name: "Time Machine",
            difficulty: "Harder",
            desc: "Introduces triple spikes and mirror portals.",
            img: timemachine
        },
        {
            name: "Cycles",
            difficulty: "Harder",
            desc: "First level to heavily use UFO gameplay.",
            img: cycles
        },
        {
            name: "xStep",
            difficulty: "Harder",
            desc: "Features speed changes and complex transitions.",
            img: xstep
        },
        {
            name: "Clutterfunk",
            difficulty: "Insane",
            desc: "One of the hardest early levels with mini mode sections.",
            img: clutterfunk
        },
        {
            name: "Theory of Everything",
            difficulty: "Insane",
            desc: "A fan favorite level with iconic soundtrack and ship gameplay.",
            img: theoryofeverything
        },
        {
            name: "Electroman Adventures",
            difficulty: "Insane",
            desc: "Popular for its music sync and fun gameplay.",
            img: electromanadventures
        },
        {
            name: "Clubstep",
            difficulty: "Demon",
            desc: "The first official demon level introducing fake spikes.",
            img: clubstep
        },
        {
            name: "Electrodynamix",
            difficulty: "Insane",
            desc: "Very fast level with chaotic ship sections.",
            img: electrodynamix
        },
        {
            name: "Hexagon Force",
            difficulty: "Insane",
            desc: "Introduces dual gameplay mechanics.",
            img: hexagonforce
        },
        {
            name: "Blast Processing",
            difficulty: "Harder",
            desc: "Introduces wave gameplay mode.",
            img: blastprocessing
        },
        {
            name: "Theory of Everything 2",
            difficulty: "Demon",
            desc: "Advanced demon level with difficult wave sections.",
            img: theoryofeverything2
        },
        {
            name: "Geometrical Dominator",
            difficulty: "Harder",
            desc: "Contains memory sections and robot gameplay.",
            img: geometricaldominator
        },
        {
            name: "Deadlocked",
            difficulty: "Demon",
            desc: "One of the hardest official levels with intense wave spam sections.",
            img: deadlocked
        },
        {
            name: "Fingerdash",
            difficulty: "Insane",
            desc: "The final official level added before Geometry Dash 2.2. It features fast gameplay, spider mechanics and impressive visual effects.",
            img: fingerdash
        }
    ];



    {/* LEVEL CARDS */ }
    let levelCards = [];

    for (let i = 0; i < levels.length; i++) {

        let level = levels[i];

        let cardLevel = (
            <div className="level-card" key={i}>

                <h2>{level.name}</h2>

                <p><b>Difficulty:</b> {level.difficulty}</p>

                <p>{level.desc}</p>

                <img src={level.img} alt={level.name} className="level-image" />

            </div>
        );

        levelCards.push(cardLevel);
    }

    return (
        <div className="levels">

            {/* INTRO SECTION */}
            <div className="intro">
                <h1>Official Geometry Dash Levels</h1>

                <p className="intro-text">
                    Geometry Dash contains many official levels created by RobTop Games.<br />
                    Every level has unique music, gameplay mechanics and increasing
                    difficulty.<br /> Players improve their reflexes and timing while progressing
                    through these levels.
                </p>
            </div>

            {/* LEVELS SECTION */}
            <h1>Geometry Dash Levels</h1>

            {levelCards}

            {/* FEATURED LEVEL SECTION */}
            <div className="featured-level">

                <h2>Featured Level of the Week</h2>

                <p><b>Name:</b> {featuredLevel.name}</p>
                <p><b>Difficulty:</b> {featuredLevel.difficulty}</p>
                <p><b>Creator:</b> {featuredLevel.creator}</p>
                <p><b>Rating:</b> {featuredLevel.rating}/10</p>

            </div>

        </div>
    );
}

export default Levels;