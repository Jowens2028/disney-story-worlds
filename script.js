const pathForm = document.querySelector("#path-form");

if (pathForm) {
  const moodControl = document.querySelector("#story-mood");
  const timeControl = document.querySelector("#time-choice");
  const resultTitle = document.querySelector("#result-title");
  const resultCopy = document.querySelector("#result-copy");

  const suggestions = {
    wonder: {
      short: ["A little wonder", "Start with an animated story or short episode, then notice the visual details and music that help make its world memorable."],
      long: ["A day of discovery", "Choose a story you enjoy, explore its related films or series, and look for ways its world appears in a park, resort, cruise, or product experience."]
    },
    adventure: {
      short: ["A fast-paced adventure", "Pick an action-focused film or episode and follow how its characters, setting, and stakes build excitement."],
      long: ["An adventure across channels", "Follow an action or sci-fi story from a screen into related experiences, and compare what changes when the audience becomes a participant."]
    },
    together: {
      short: ["A shared story moment", "Choose a film or sports event that friends or family can enjoy together, then talk about the moment everyone remembers most."],
      long: ["A full day together", "Plan a day around a shared story: watch or revisit the content, take a break for a related activity, and reflect on what made the experience feel connected."]
    }
  };

  pathForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const mood = moodControl.value;
    const time = timeControl.value;
    const suggestion = suggestions[mood]?.[time];

    if (!suggestion) {
      resultTitle.textContent = "Choose your story path";
      resultCopy.textContent = "Select a mood and time option to see a suggestion.";
      return;
    }

    resultTitle.textContent = suggestion[0];
    resultCopy.textContent = suggestion[1];
  });
}
