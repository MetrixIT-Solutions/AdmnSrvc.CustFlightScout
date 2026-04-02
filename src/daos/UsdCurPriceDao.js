/**
 * Copyright (C) Skillworks IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Jan 2023
 */

const SetRes = require('../SetRes');
const logger = require('../lib/logger');
const IntCurrencies = require('../schemas/IntCurrencies');

const createCurrenyData = (createData, callback) => {
  createData.save().then((uResObj) => {
    const result = SetRes.responseData(uResObj);
    callback(result);
  }).catch((error) => {
    logger.error('There was an Un-konwn Error occured in daos/usdCurPriceDao.js, at createCurrenyData:' + error);
    const err = SetRes.unKnownErr({});
    callback(err);
  });
}

const getCurrenyData = (query, callback) => {
  IntCurrencies.findOne(query).then((resObj) => {
    if (resObj) {
      const result = SetRes.responseData(resObj);
      callback(result);
    } else {
      const df = SetRes.noData({});
      callback(df);
    }
  }).catch((error) => {
    logger.error('Un-konwn Error in service/usdCurPriceDao.js, at getCurrenyData:' + error);
    const err = SetRes.unKnownErr({});
    callback(err);
  })
}

const updateCurrenyData = (query, updateObj, callback) => {
  IntCurrencies.findOneAndUpdate(query, { $set: updateObj }, { new: true }).then((resObj) => {
    if (resObj && resObj._id) {
      const sr = SetRes.responseData(resObj);
      callback(sr);
    } else {
      const uf = SetRes.updateFailed({});
      callback(uf);
    }
  }).catch((error) => {
    logger.error('Un-konwn Error in daos/usdCurPriceDao.js, at updateCurrenyData:' + error);
    const err = SetRes.unKnownErr({});
    callback(err);
  })
}

module.exports = {
  updateCurrenyData, getCurrenyData, createCurrenyData
};
