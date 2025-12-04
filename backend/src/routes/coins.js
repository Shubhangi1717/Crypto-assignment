const express = require('express');
const router = express.Router();
const { getCoinList, getCoinDetail } = require('../controllers/coinController');

router.get('/markets', getCoinList);
router.get('/:id', getCoinDetail);

module.exports = router;