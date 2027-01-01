async function loadUpcomingFixtures() {
  const list = document.getElementById("upcoming-fixtures");
  if (!list) return;

  try {
    const response = await fetch("/data/standings.json?v=20270102a", { cache: "no-cache" });
    if (!response.ok) return;

    const { leagues } = await response.json();
    const fixtures = leagues.find((league) => league.id === "epl")?.upcomingMatches ?? [];
    for (const fixture of fixtures) {
      const item = document.createElement("li");
      const teams = document.createElement("strong");
      const time = document.createElement("span");
      teams.textContent = fixture.match;
      time.className = "fixture-time";
      time.textContent = fixture.time;
      item.append(teams, time);
      list.append(item);
    }
  } catch {
    // The official schedule link is available if the local feed cannot load.
  }
}

loadUpcomingFixtures();
