/**
 * Copyright (C) Skillworks IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Jan 2023
 */

var cron = require('node-cron');
var config = require('config');

const util = require('../lib/util');
const SetRes = require('../SetRes');
const FlightsSearchSrvc = require('../services/FlightsSearchSrvc');
const usdCurPriceSrvc = require('../services/usdCurPriceSrvc');

const apiServerStatus = (req, res) => {
  const resObj = SetRes.apiServerStatus();
  util.sendApiResponse(res, resObj);
}

// --- Begin: CronJob  for Top destination create
cron.schedule('0 6 * * *', () => {
  FlightsSearchSrvc.createTopDestinationsData();
  FlightsSearchSrvc.delRpItnryData();
});
// --- End: CronJob  for Top destination create

// cron.schedule('0 6 * * *', () => {
//   FlightsSearchSrvc.delRpItnryData();
// });

//----Begin------12pm,13pm -------
cron.schedule('0 4,14 * * *', () => {
	usdCurPriceSrvc.updateUsdCurrencyData(config.getUsdCurrencyPriceDataApiKey2); 
});
//----End------12pm,13pm -------
//----Begin------14pm,15pm -------
cron.schedule('0 5,15 * * *', () => {
	usdCurPriceSrvc.updateUsdCurrencyData(config.getUsdCurrencyPriceDataApiKey1); 
});
//----End------14pm,15pm -------

// ----Begin------12:30pm-------
// cron.schedule('30 12 * * *', () => {
// 	usdCurPriceSrvc.updateUsdCurrencyData();
// });
// ----End------12:30pm-------

module.exports = { apiServerStatus };
