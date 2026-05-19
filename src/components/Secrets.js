import "./Secrets.css";

import vault from "../images/vault.jpg";
import chamber from "../images/chamber.jpg";
import basement from "../images/basement.jpg";
import scratch from "../images/scratch.jpg";

function Secrets() {

    return (
        <div className="secrets">

            {/* SECRETS */}
            <div className="secrets-header">
                <h1>Geometry Dash Secrets</h1>

                <p>
                    Geometry Dash is filled with hidden content, secret areas,
                    mysterious vaults and unlockable rewards. Many players spend
                    hours searching for codes, keys and easter eggs hidden inside
                    the game.
                </p>
            </div>

            <div className="secret-card">

                <h2>The Vault</h2>

                <img src={vault} alt="The Vault" className="secret-image" />

                <p>
                    The Vault is one of the most famous secret areas in Geometry Dash.
                    Players can enter special codes to unlock icons, colors and other
                    rewards. The Vault Keeper often gives mysterious hints and messages.
                </p>

                <p>
                    Some codes are simple while others require achievements or hidden
                    items before they work. This makes the game feel more interactive
                    and encourages exploration.
                </p>

            </div>

            <div className="secret-card">

                <h2>Chamber of Time</h2>

                <img src={chamber} alt="Chamber of Time" className="secret-image" />

                <p>
                    The Chamber of Time is another hidden location unlocked through
                    special steps inside the game. It contains unique dialogue and
                    additional secret rewards.
                </p>

                <p>
                    Players must collect diamonds and interact with hidden objects
                    before gaining access to this area.
                </p>

            </div>

            <div className="secret-card">

                <h2>The Basement</h2>

                <img src={basement} alt="The Basement" className="secret-image" />

                <p>
                    The Basement is unlocked after collecting demon keys. Inside,
                    players meet a mysterious character trapped behind bars.
                </p>

                <p>
                    Completing quests for this character unlocks exclusive icons,
                    colors and achievements.
                </p>

            </div>

            <div className="secret-card">

                <h2>Scratch's Shop</h2>

                <img src={scratch} alt="Scratch Shop" className="secret-image" />

                <p>
                    Scratch's Shop is a hidden store where players can spend mana
                    orbs on exclusive customization items.
                </p>

                <p>
                    To unlock the shop, players need a certain amount of diamonds.
                    Many icons sold there cannot be obtained anywhere else in the game.
                </p>

            </div>

            {/* WHY IMPORTANT */}
            <div className="secret-info">

                <h2>Why Secrets Are Important</h2>

                <p>
                    Secrets make Geometry Dash more than just a platform game.
                    They give players reasons to explore menus, complete achievements
                    and interact with hidden mechanics.
                </p>

                <p>
                    The mystery surrounding these secret areas became one of the
                    reasons why the Geometry Dash community stayed active for many years.
                </p>

            </div>

        </div>
    );
}

export default Secrets;