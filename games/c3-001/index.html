<!doctype html>
<html lang="en-ZA">
  <head>
    <meta charset="utf-8" />
    <title>Jozi Rush • Gauteng Taxi Run</title>
    <meta
      name="description"
      content="Drive a minibus taxi through Joburg, Sandton and Pretoria. Beat twelve other drivers to the next fare, dodge potholes and beat the passenger’s clock."
    />
    <meta
      name="viewport"
      content="width=device-width, initial-scale=1, viewport-fit=cover"
    />
    <meta name="theme-color" content="#121616" />
    <link rel="stylesheet" href="style.css" />
  </head>
  <body>
    <canvas id="game" aria-label="3D taxi driving game"></canvas>
    <div id="marks"></div>
    <div id="pulse" hidden></div>
    <div id="hud" hidden>
      <header>
        <div class="brand"><i></i>JOZI<span>RUSH</span></div>
        <div class="line"></div>
        <div class="location">
          <small
            ><span id="place">JOBURG CBD</span
            ><span id="conditions"></span></small
          ><b id="street">Rissik Street</b>
        </div>
        <div class="stat">
          <small>SHIFT</small><strong id="clock">06:00</strong>
        </div>
        <div class="stat"><small>FARES</small><strong id="done">0</strong></div>
        <div class="stat">
          <small>WALLET</small><strong class="gold" id="cash">R0</strong>
        </div>
        <button
          class="glass"
          aria-label="Photo mode"
          title="Photo mode (F)"
          id="photo"
        >
          <svg viewBox="0 0 24 24">
            <path d="M2 7H6L8 4H16L18 7H22V20H2Z" />
            <circle cx="12" cy="13" r="4" />
          </svg>
        </button>
        <button class="glass" aria-label="Mute" title="Sound" id="sound">
          <svg viewBox="0 0 24 24">
            <path d="M3 9H7L12 5V19L7 15H3Z" />
            <path id="waves" d="M16 8Q20 12 16 16M19 5Q26 12 19 19" />
          </svg>
        </button>
        <button
          class="glass"
          id="pause"
          aria-label="Pause and help"
          title="Pause and help"
        >
          <svg viewBox="0 0 24 24">
            <path d="M8 5V19M16 5V19" stroke-width="4.4" />
          </svg>
        </button>
      </header>
      <div id="spawn">
        <div class="startline">
          <small>START YOUR SHIFT</small
          ><button id="workshop">Garage <span id="savings">R0</span> ›</button>
        </div>
        <div>
          <button data-city="0">Joburg CBD</button
          ><button data-city="1">Sandton</button
          ><button data-city="2">Pretoria</button>
        </div>
        <div class="skyrow" role="group" aria-label="Starting conditions">
          <button data-sky="day">Day</button
          ><button data-sky="sunset">Sunset</button
          ><button data-sky="night">Night</button
          ><button data-sky="storm">Storm</button>
        </div>
        <p class="forecast">Time and weather change as you drive.</p>
      </div>
      <div id="nav" hidden>
        <div id="arrow"></div>
        <div><small id="action"></small><strong id="distance"></strong></div>
      </div>
      <div id="feed" hidden aria-live="polite"></div>
      <div id="penalty" hidden></div>
      <div id="leader" hidden></div>
      <div id="job">
        <div class="flex">
          <div><small id="badge"></small><b id="dest"></b></div>
          <strong id="deadline"></strong>
        </div>
        <div id="meter" hidden><i></i></div>
        <div id="hint"></div>
      </div>
      <a id="store" hidden target="_blank" rel="noopener noreferrer"
        ><img alt="" />
        <div><b></b><span>Download on the App Store</span></div></a
      >
      <div id="gauge">
        <b id="speed">0</b><small>KM/H</small><em id="gear">N</em
        ><i id="rpm"></i>
      </div>
      <footer>
        <div class="desktop">
          <kbd>WASD</kbd> Drive <kbd>Space</kbd> Brake <kbd>C</kbd> Camera
          <kbd>H</kbd> Horn
        </div>
        <button id="next" title="Select another passenger (N)">
          Next rider
        </button>
        <button id="assist" title="Toggle slower route assistance (G)">
          Route assist
        </button>
      </footer>
      <div id="mobile">
        <div>
          <button data-key="left" aria-label="Steer left">L</button
          ><button data-key="right" aria-label="Steer right">R</button>
        </div>
        <div>
          <button data-key="back">REV</button
          ><button data-key="brake">STOP</button
          ><button data-key="gas">GO</button>
        </div>
      </div>
    </div>
    <div id="photoPanel" hidden>
      <div class="photohead">
        <button id="closeshot">‹ Back</button><small>PHOTO MODE</small
        ><button id="capture">Save photo</button>
      </div>
      <div class="photobar">
        <small>Drag to orbit • Select again to cycle</small>
        <div>
          <button data-focus="taxi">My taxi</button
          ><button data-focus="people">People</button
          ><button data-focus="cars">Traffic</button>
          <button id="far" aria-label="Zoom out">−</button
          ><button id="near" aria-label="Zoom in">+</button>
        </div>
      </div>
    </div>
    <div id="garage" hidden>
      <div class="flex"><strong>GARAGE</strong><b id="garagecash"></b></div>
      <p>Fares and tips fund upgrades. Tickets come out of your earnings.</p>
      <div class="flex finishes">
        <button
          style="--look: #ffffff"
          data-look="0"
          title="Classic"
          aria-label="Classic"
        ></button
        ><button
          style="--look: #9156ed"
          data-look="1"
          title="Midnight"
          aria-label="Midnight"
        ></button
        ><button
          style="--look: #e36827"
          data-look="2"
          title="Copper"
          aria-label="Copper"
        ></button
        ><button
          style="--look: #131522"
          data-look="3"
          title="Executive"
          aria-label="Executive"
        ></button>
      </div>
      <div class="flex"><b id="finish"></b><button id="equip"></button></div>
      <div id="upgrades">
        <button id="engine"></button><button id="tyres"></button
        ><button id="suspension"></button>
      </div>
      <button id="leave">Back to shift</button>
    </div>
    <div id="modal" hidden>
      <section role="dialog" aria-modal="true" aria-labelledby="title">
        <small>JOZI RUSH &nbsp; / &nbsp; GAUTENG</small>
        <h1 id="title"></h1>
        <div id="report"></div>
        <div id="help">
          <p>
            Earn more than twelve rival taxis in six minutes. Drive to the
            waving rider first, then follow the green arrows. A faster arrival
            earns a bigger tip. Miss the deadline and your passenger changes
            taxis.
          </p>
          <p>
            <b>WASD or arrows</b> to drive. S brakes and reverses. Press Space
            to brake, C to change camera, H to hoot, N for another passenger, G
            for slower route assist and P to pause. On mobile, hold the pedals
            and steer with L and R. F opens photo mode. Drag to orbit and zoom
            with the wheel or the + and − buttons.
          </p>
          <p>
            Sandton has smooth roads. Watch for potholes and roadworks in Joburg
            and Pretoria. Run a red light in front of the police and you pull
            over for a ticket. You start with R30 and each fine costs up to R15.
            Your passenger’s clock keeps ticking.
          </p>
          <p>
            Rank queues carry up to five people for a group fare. Between
            shifts, open the garage to use your earnings. A full day passes in
            six minutes. Your starting weather changes as you drive. Allow extra
            braking distance until wet roads dry.
          </p>
          <p>
            For an intercity trip, take a northbound motorway from Joburg
            through Sandton to Pretoria, or head south for Joburg. Pull in near
            an app storefront to open its listing.
          </p>
        </div>
        <button id="resume">Resume</button
        ><button id="restart">New shift</button>
        <p class="credit">
          Thami • GPT-6.3 Astra • Qwen3-TTS voices<br />Fictional map of
          Gauteng.
          <a href="credits.txt" target="_blank" rel="noopener">Credits</a>
        </p>
      </section>
    </div>
    <div id="loader">
      <div>
        <div class="brand"><i></i>JOZI<span>RUSH</span></div>
        <p>Loading Gauteng…</p>
      </div>
    </div>
    <script src="game.js"></script>
  </body>
</html>
