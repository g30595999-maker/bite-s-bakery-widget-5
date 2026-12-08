
(() => {
  "use strict";

  const timeNode = document.getElementById("localTime");
  const dateNode = document.getElementById("localDate");
  const kickerNode = document.getElementById("messageKicker");
  const titleNode = document.getElementById("messageTitle");
  const copyNode = document.getElementById("messageCopy");
  const noteNode = document.getElementById("messageNote");
  const button = document.getElementById("noteButton");

  // Original, verified Dr. Luuk Herssen in-game dialogue.
  const luukMessages = [
    {
      text: "Take it easy. Do you want one too?",
      source: "Idle: III",
      url: "https://wutheringwaves.fandom.com/wiki/Luuk_Herssen/Voicelines"
    },
    {
      text: "May things go well for you.",
      source: "What Burns Beneath Frostlands",
      url: "https://wuthering.th.gl/db/stories/story_100033"
    },
    {
      text: "I'm always here.",
      source: "What Burns Beneath Frostlands",
      url: "https://wuthering.th.gl/db/stories/story_100033"
    },
    {
      text: "Just get some rest.",
      source: "Gold Suspended in Shadows",
      url: "https://wuthering.th.gl/db/stories/story_100037"
    },
    {
      text: "Don't push yourself too hard.",
      source: "All That Sunlight Touches",
      url: "https://wuthering.th.gl/db/stories/story_100036"
    },
    {
      text: "Go a little easier on yourself.",
      source: "All That Sunlight Touches",
      url: "https://wuthering.th.gl/db/stories/story_100036"
    },
    {
      text: "Come in. Let's talk over some hot drinks.",
      source: "Starlights from Yesterdays",
      url: "https://wuthering.th.gl/db/stories/story_100040"
    }
  ];

  let currentIndex = -1;

  function setMessage(kicker, title, copy, source = null) {
    kickerNode.textContent = kicker;
    titleNode.textContent = title;
    copyNode.textContent = copy;

    noteNode.hidden = !source;

    if (source) {
      noteNode.textContent = "SOURCE · " + source.source;
      noteNode.href = source.url;
    }
  }

  // Display the visitor's own local time and date.
  function updateClock() {
    const now = new Date();

    timeNode.textContent = new Intl.DateTimeFormat(undefined, {
      hour: "numeric",
      minute: "2-digit"
    }).format(now);

    dateNode.textContent = new Intl.DateTimeFormat(undefined, {
      weekday: "short",
      month: "short",
      day: "numeric"
    }).format(now);

    window.setTimeout(
      updateClock,
      60000 - (now.getTime() % 60000) + 30
    );
  }

  // Cycle through Luuk's seven verified in-game lines.
  function requestCheckIn() {
    currentIndex = (currentIndex + 1) % luukMessages.length;

    const item = luukMessages[currentIndex];

    setMessage(
      "DR. LUUK // IN-GAME DIALOGUE",
      "A word from Dr. Luuk.",
      item.text,
      item
    );
  }

  button.addEventListener("click", requestCheckIn);

  // Initialize the clock without generating dialogue.
  updateClock();

  // Initial neutral display.
  setMessage(
    "DR. LUUK // IN-GAME DIALOGUE",
    "A quiet moment.",
    "Request a check-in to hear a line from Dr. Luuk."
  );
})();
