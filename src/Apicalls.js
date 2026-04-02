/**
 * Copyright (C) Skillworks IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Jan 2023
 */

var axios = require('axios');
var config = require('config');

const getFlightsSearchResults = (data, callback) => {
  const headers = { headers: {SearchAccessToken: config.SearchAccessToken} };
  axios.post(config.mondieeflightSearchApi, data, headers).then((res) => callback(res.data)).catch((err) => {callback({})});
}

const usdCurrencyData = (apiKey, callback) => {
  axios.get(apiKey).then(response => {
    const data = response.data;
    callback(data);
  }).catch(error => {callback({})});
}

module.exports = {
  getFlightsSearchResults, usdCurrencyData
};
