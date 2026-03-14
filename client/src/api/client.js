const API_BASE_URL = import.meta.env.VITE_API_URL;
console.log(import.meta.env.VITE_API_URL);

export const fetchFromApi = async (path, params = {}) => {
    const url = new URL(`${API_BASE_URL}/${path}`);
    Object.entries(params).forEach(([key, value]) => {
        url.searchParams.append(key, value);
    });

    const response = await fetch(url.toString());
    if (!response.ok) {
        throw new Error('Network response was not ok');
    }
    return response.json();
};

export const getFixtures = (date, leagueId = null) => {
    const params = { date };
    if (leagueId) params.leagueId = leagueId;
    return fetchFromApi('fixtures', params);
};
export const getLeague = (id) => fetchFromApi(`leagues/${id}`);
export const getStandings = (seasonId) => fetchFromApi(`standings/seasons/${seasonId}`);
export const getMatch = (id) => fetchFromApi(`matches/${id}`);
export const getLivescores = () => fetchFromApi('livescores/inplay');
export const getStandingsLive = (leagueId) => fetchFromApi(`standings/live/${leagueId}`)
export const getTopScorers = (leagueId) => fetchFromApi(`topscorers/league/${leagueId}`)
