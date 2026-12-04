

//Plants
export async function loadPlants() {
    try {
        let reponse = await fetch("plants.json")
        if(!reponse.ok) throw new Error(reponse.status)
        let parsed = await reponse.json()
        let data = parsed.plants
        return data
    } catch(err) {
        console.log(`Fetch failed: ${err}`)
        return false
    }
}

// Weather
const METEOSOURCE_KEY = "ujt0gthdcqwxjnsntxd9mlig04nthxut9ye2aieh";
const DEFAULT_PLACE_ID = "safi";

export async function loadWeather(place = DEFAULT_PLACE_ID) {
  const url =
    `https://www.meteosource.com/api/v1/free/point?place_id=${place}&sections=current%2Chourly%2Calerts&language=en&units=metric&key=${METEOSOURCE_KEY}`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to bring weather data (${response.status})`);
    }

    const data = await response.json();
    const current = data.current ?? {};
    return {
      temp: Math.round(Number(current.temperature ?? 0)),
      summary: current.summary ?? "Indisponible",
      iconNum: current.icon_num ?? 1,
      rain: Number(current.precipitation?.total ?? 0),
      wind: Number(current.wind?.speed ?? 0),
    };
  } catch (err) {
    console.error(err);
    return false
  }
}