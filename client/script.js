// Fetch and render initial events list on page load
fetch("http://localhost:5000/events")
  .then(response => response.json())
  .then(events => {
    events.forEach(renderEvent);
  })
  .catch(error => console.error("Error pulling initial event records:", error));

// Form submission handler
document.querySelector("form").addEventListener("submit", (e) => {
  e.preventDefault();
  
  const titleInput = document.querySelector("#title");
  const title = titleInput.value.trim();

  if (!title) return;

  fetch("http://localhost:5000/events", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title })
  })
  .then(response => {
    if (!response.ok) throw new Error("Server rejected event creation");
    return response.json();
  })
  .then(newEvent => {
    renderEvent(newEvent);
    titleInput.value = ""; // Clear input field
  })
  .catch(error => console.error("Error posting new event:", error));
});

function renderEvent(event) {
  const li = document.createElement("li");
  li.textContent = event.title;
  
  const eventList = document.querySelector("#event-list");
  if (eventList) {
    eventList.appendChild(li);
  }
}