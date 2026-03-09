import fetch from 'node-fetch';
import dotenv from 'dotenv';

dotenv.config();

const API_TOKEN = process.env.SPORTMONKS_API_TOKEN;
const BASE_URL = process.env.BASE_URL;

const fetchSportMonks = async (path, params = {}, fetchAllPages = false) => {
  let url = new URL(`${BASE_URL}/${path}`);
  url.searchParams.append('api_token', API_TOKEN);
  url.searchParams.append('per_page', '50'); // 👈 max per page

  Object.entries(params).forEach(([key, value]) => {
    url.searchParams.append(key, value);
  });

  try {
    let allData = [];
    let currentPage = 1;

    while (true) {
      const pageUrl = new URL(url.toString());
      pageUrl.searchParams.set('page', currentPage);

      console.log(`Fetching page ${currentPage}: ${pageUrl.toString()}`);

      const response = await fetch(pageUrl.toString());
      const data = await response.json();

      console.log('Pagination info:', data.pagination);

      if (!response.ok) throw new Error(data.message || 'Error fetching from SportMonks');

      // if (Array.isArray(data.data)) {
      //   allData = [...allData, ...data.data];
      // } else {
      //   return data;
      // }

      if (!data.pagination) {
        return data; // single response endpoints like topscorers
      }

      allData = [...allData, ...data.data];
      console.log(JSON.stringify(data, null, 2))

      if (data.pagination?.has_more) {
        currentPage++;
      } else {
        break;
      }
    }

    console.log(`Total fetched: ${allData.length}`);
    return { data: allData };

  } catch (error) {
    console.error(`SportMonks API Error (${path}):`, error);
    throw error;
  }
};

export const getFixturesByDate = async (date, leagueId = null) => {
  const params = {
    include: 'league;participants;scores;state',
  };

  if (leagueId) {
    params.filter = `fixtureLeagues:${leagueId}`;
  }

  return fetchSportMonks(`fixtures/date/${date}`, params, true);
};

export const getStandingsBySeason = async (seasonId) => {
  return fetchSportMonks(`standings/seasons/${seasonId}`, {
    include: 'league;participant',
  });
};

export const getLeagueById = async (leagueId) => {
  return fetchSportMonks(`leagues/${leagueId}`, {
    include: 'currentSeason',
  });
};

export const getMatchDetails = async (fixtureId) => {
  return fetchSportMonks(`fixtures/${fixtureId}`, {
    include: 'league;participants;scores;events.player;events.type;statistics.type;venue',
  }, false);
};

export const getLivescores = async () => {
  return fetchSportMonks('livescores/inplay', {
    include: 'league;participants;scores;state;periods',
  }, false);
};


export const getStandingsLive = async (leagueId) => {
  return fetchSportMonks(`standings/live/leagues/${leagueId}`, {
    include: 'participant;details'
  }, false)
}


export const getLeagueWithSeason = async (leagueId) => {
  return fetchSportMonks(`leagues/${leagueId}`, {
    include: 'currentSeason'
  }, false)
}

export const getTopScorersBySeason = async (seasonId) => {
  return fetchSportMonks(`topscorers/seasons/${seasonId}`, {
    include: 'player;participant;type'
  }, false)
}