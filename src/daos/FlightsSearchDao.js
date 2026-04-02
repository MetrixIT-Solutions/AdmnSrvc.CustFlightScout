/**
 * Copyright (C) Skillworks IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Jan 2023
 */

const SetRes = require('../SetRes');
const logger = require('../lib/logger');
// const FlightsSearches = require('../schemas/FlightsSearches');
const RepriceItinerary = require('../schemas/RepriceItineraries');
const TopDestinations = require('../schemas/TopDestinations');

const commonCreateFunc = (createData, callback) => {
  createData.save().then((uResObj) => {
    const result = SetRes.responseData(uResObj);
    callback(result);
  }).catch((error) => {
    logger.error('There was an Un-konwn Error occured in daos/FlightsSearchDao.js, at commonCreateFunc:' + error);
    const err = SetRes.unKnownErr({});
    callback(err);
  });
};

const getRpItnryData = (query, callback) => {
  RepriceItinerary.find(query).then((resObj) => {
    if (resObj && resObj.length > 0) {
      const result = SetRes.responseData(resObj);
      callback(result);
    } else {
      const df = SetRes.deleteFailed([]);
      callback(df);
    }
  }).catch((error) => {
    logger.error('Un-konwn Error in service/FlightsSearchDao.js, at getRpItnryData:' + error);
    const err = SetRes.unKnownErr({});
    callback(err);
  });
}

const delRpItnryData = (query, callback) => {
  RepriceItinerary.findOneAndDelete(query).then((resObj) => {
    if (resObj && resObj._id) {
      const result = SetRes.responseData(resObj);
      callback(result);
    } else {
      const df = SetRes.deleteFailed({});
      callback(df);
    }
  }).catch((error) => {
    logger.error('Un-konwn Error in service/FlightsSearchDao.js, at delRpItnryData:' + error);
    const err = SetRes.unKnownErr({});
    callback(err);
  });
}

const getTopFlightDestinationData = (query, callback) => {
  TopDestinations.findOne(query).then((resObj) => {
    if (resObj && resObj._id) {
      const result = SetRes.responseData(resObj);
      callback(result);
    } else {
      const df = SetRes.noData({});
      callback(df);
    }
  }).catch((error) => {
    logger.error('Un-konwn Error in service/FlightsSearchDao.js, at getTopFlightDestinationData:' + error);
    const err = SetRes.unKnownErr({});
    callback(err);
  });
}

const updateTopDestinationData = (query, updateObj, callback) => {
  TopDestinations.findOneAndUpdate(query, { $set: updateObj }, { new: true }).then((resObj) => {
    if (resObj && resObj._id) {
      const sr = SetRes.responseData(resObj);
      callback(sr);
    } else {
      const uf = SetRes.updateFailed({});
      callback(uf);
    }
  }).catch((error) => {
    logger.error('Un-konwn Error in daos/FlightsSearchDao.js, at updateUserAgentData:' + error);
    const err = SetRes.unKnownErr({});
    callback(err);
  });
}

module.exports = {
  commonCreateFunc, getRpItnryData, delRpItnryData, getTopFlightDestinationData, updateTopDestinationData
};
