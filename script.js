async function loadEvents() {
  const list = document.querySelector("#starred");
  const status = document.querySelector("#status");
  let events;

  try {
    const response = await fetch("events.json");
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const data = await response.json();
    if (
      !Array.isArray(data) ||
      !data.every(
        (event) =>
          event &&
          typeof event.name === "string" &&
          typeof event.starred === "string",
      )
    ) {
      throw new TypeError("Repository data has an invalid format");
    }

    events = data;
  } catch (error) {
    console.error("Failed to load starred repositories.", error);
    status.textContent =
      "Unable to load starred repositories. Please try again later.";
    return;
  }

  events.forEach((event) => {
    const item = document.createElement("li");
    item.textContent = `${event.name} — starred ${event.starred}`;
    list.appendChild(item);
  });

  status.textContent =
    events.length === 0
      ? "No starred repositories found."
      : `Loaded ${events.length} starred repositories.`;
}

loadEvents();
