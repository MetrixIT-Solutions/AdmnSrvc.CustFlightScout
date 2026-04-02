/**
 * Copyright (C) Skillworks IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Jan 2023
 */

const { v4: uuidv4 } = require('uuid');

const CommonSrvc = require('../services/CommonSrvc');

const updateCurrenyData = (data) => {
  const query = { source: data.source, delFlag: false }
  const updateData = setUpdateObj(data);
  return { query, updateData };
}

const createCurrenyData = (data) => {
  const currentUTC = CommonSrvc.currUTCObj();
  const _id = uuidv4();
  return {
    _id: _id,
    timestamp: data.timestamp,
    source: data.source,
    currencies: data.quotes,

    cuType: 'Customer',
    cUser: _id,
    cuName: 'Guest',
    cDtStr: currentUTC.currUTCDtTmStr,
    cDtNum: currentUTC.currUTCDtTmNum,
    uuType: 'Customer',
    uUser: _id,
    uuName: 'Guest',
    uDtStr: currentUTC.currUTCDtTmStr,
    uDtNum: currentUTC.currUTCDtTmNum
  };
}

const getCurrencyData = (data) => {
  const query = { source: data.source, delFlag: false };
  return {query};
}

module.exports = {
  updateCurrenyData, createCurrenyData, getCurrencyData
};

const setUpdateObj = (data) => {
  const _id = uuidv4();
  const currentUTC = CommonSrvc.currUTCObj();
  return {
    timestamp: data.timestamp,
    source: data.source,
    currencies: data.quotes,

    cuType: 'Customer',
    cUser: _id,
    cuName: 'Guest',
    cDtStr: currentUTC.currUTCDtTmStr,
    cDtNum: currentUTC.currUTCDtTmNum,
    uuType: 'Customer',
    uUser: _id,
    uuName: 'Guest',
    uDtStr: currentUTC.currUTCDtTmStr,
    uDtNum: currentUTC.currUTCDtTmNum
  };
}
