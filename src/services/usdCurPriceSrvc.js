/**
 * Copyright (C) Skillworks IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Jan 2023
 */

const Apicalls = require('../Apicalls')
const usdCurPriceDaoImpl = require('../daosimplements/UsdCurPriceDaoImpl');
const usdCurPriceDao = require('../daos/UsdCurPriceDao');
const IntCurrenciesClsd = require('../schemas/IntCurrenciesClsd');
const IntCurrencies = require('../schemas/IntCurrencies');

const updateUsdCurrencyData = (apiKey) => {
  Apicalls.usdCurrencyData(apiKey, resObj => {
    // === Create=====
    const createObj = usdCurPriceDaoImpl.createCurrenyData(resObj);
    const setData = new IntCurrenciesClsd(createObj);
    usdCurPriceDao.createCurrenyData(setData, (data) => {});

    // =====update =====
    const getData = usdCurPriceDaoImpl.getCurrencyData(resObj);
    usdCurPriceDao.getCurrenyData(getData.query, (data) => {
      if(data.status == '200') {
        const dataObj = usdCurPriceDaoImpl.updateCurrenyData(resObj);
        usdCurPriceDao.updateCurrenyData(dataObj.query, dataObj.updateData, (response) => { });
      } else {
        const createObj = usdCurPriceDaoImpl.createCurrenyData(resObj);
        const setData = new IntCurrencies(createObj);
        usdCurPriceDao.createCurrenyData(setData, (data) => {});
      }
    });
  });
}

module.exports = {
  updateUsdCurrencyData
};