import express from 'express';
import * as sportmonks from '../services/sportmonks.js';

const router = express.Router();

router.get('/fixtures', async (req, res) => {
    try {
        const { date, leagueId } = req.query;
        if (!date) return res.status(400).json({ error: 'Date is required' });
        const fixtures = await sportmonks.getFixturesByDate(date, leagueId);
        res.json(fixtures);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.get('/leagues/:id', async (req, res) => {
    try {
        const data = await sportmonks.getLeagueById(req.params.id);
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch league' });
    }
});

router.get('/standings/seasons/:id', async (req, res) => {
    try {
        const data = await sportmonks.getStandingsBySeason(req.params.id);
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch standings' });
    }
});

router.get('/matches/:id', async (req, res) => {
    try {
        const data = await sportmonks.getMatchDetails(req.params.id);
        res.json(data);
    } catch (error) {
        console.error('Match details error:', error.message); // 👈 add this
        res.status(500).json({ error: error.message }); // 👈 return real error
    }
});

router.get('/livescores/inplay', async (req, res) => {
    try {
        const data = await sportmonks.getLivescores();
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.get('/standings/live/:leagueId', async (req, res) => {
    try {
        const data = await sportmonks.getStandingsLive(req.params.leagueId)
        res.json(data)
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
})

router.get('/topscorers/league/:leagueId', async (req, res) => {
    try {
        const leagueData = await sportmonks.getLeagueById(req.params.leagueId)
        console.log('Full league data:', JSON.stringify(leagueData?.data).substring(0, 500))
        const seasonId = leagueData?.data?.currentseason?.id
        if (!seasonId) return res.status(404).json({ error: 'No active season found' })
        const data = await sportmonks.getTopScorersBySeason(seasonId)
        res.json(data)
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
})
export default router;
