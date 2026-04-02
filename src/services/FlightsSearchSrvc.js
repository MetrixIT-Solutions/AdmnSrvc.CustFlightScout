/**
 * Copyright (C) Skillworks IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Jan 2023
 */

const fs = require('fs');
const filePath = 'assets/requests/search.json';
const logger = require('../lib/logger');
var moment = require('moment');

const FlightsSearchDao = require('../daos/FlightsSearchDao');
const FlightsSearchDaoImpl = require('../daosimplements/FlightsSearchDaoImpl');
const TopDestinations = require('../schemas/TopDestinations');
const RepriceItinerariesClsd = require('../schemas/RepriceItinerariesClsd');
const Apicalls = require('../Apicalls');

const createTopDestinationsData = () => {
  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      logger.error('Error reading the JSON file:', err);
      return;
    }
    const jsonData = JSON.parse(data);
    setSearchData(0, 0, jsonData, (resObj) => { });
  })
}

const delRpItnryData = () => {
  const qry = FlightsSearchDaoImpl.getItryQry();
  FlightsSearchDao.getRpItnryData(qry, resObj => {
    setRpItnryClsdData(resObj.resData?.result, 0, res => {});
  });
}

module.exports = {
  createTopDestinationsData, delRpItnryData
};


const setSearchData = (i, repeat, data, callback) => {
  if (data && i < data.length) {
    let searchData = data[i] && data[i].searchQuery;
    const routeInfos = setRouteInfosData(searchData.routeInfos);
    searchData['routeInfos'] = routeInfos;
    const travelType = searchData && searchData.travelType;
    const mondieReq = FlightsSearchDaoImpl.setMondiData(travelType, searchData);
    Apicalls.getFlightsSearchResults(mondieReq, (resObj) => {
      if (resObj.FlightItinerary && resObj.FlightItinerary.length > 0) {
        const data1 = FlightsSearchDaoImpl.setTopDestinationsData(searchData, resObj.FlightItinerary[0]);
        const findObj = FlightsSearchDaoImpl.getTopDestinationsData(data1);
        FlightsSearchDao.getTopFlightDestinationData(findObj.query, (resObj1) => {
          if (resObj1 && resObj1.status == '200') {
            FlightsSearchDao.updateTopDestinationData(findObj.query, findObj.updateObj, (resObj2) => {
              setTimeout(() => {setSearchData(i + 1, 0, data, callback)}, 2000);
            });
          } else {
            const obj = new TopDestinations(data1);
            FlightsSearchDao.commonCreateFunc(obj, (resObj) => {
              setTimeout(() => { setSearchData(i + 1, 0, data, callback)}, 2000)
            });
          }
        });
      } else {
        setTimeout(() => {
          if(repeat < 3)
            setSearchData(i, repeat+1, data, callback);
          else setSearchData(i + 1, 0, data, callback);
        }, 2000);
      }
    });
  } else {
    callback('Successs');
  }
}

const setRouteInfosData = (routeInfos) => {
  const data = routeInfos && routeInfos.map(item => {
    const min = 25;
    const max = 45;
    const randomDecimal = Math.random();
    const randomNumber = min + randomDecimal * (max - min);
    const data1 = Math.round(randomNumber);
    const result1 = new Date();
    result1.setDate(result1.getDate() + data1);
    const DepartureTime = moment(result1).format('YYYY-MM-DD');
    return ({
      ...item, tDate: DepartureTime
    });
  });
  return data;
}

const setRpItnryClsdData = (arr, i, cb) => {
  if (i < arr.length) {
    const data = arr[i];
    const qry =  FlightsSearchDaoImpl.delItnryQry(data._id);
    FlightsSearchDao.delRpItnryData(qry, resObj => {
      const crtObj = FlightsSearchDaoImpl.setRpItnryClsdData(resObj.resData.result);
      const obj = new RepriceItinerariesClsd(crtObj);
      FlightsSearchDao.commonCreateFunc(obj, (resObj) => {
        setRpItnryClsdData(arr, i+1, cb);
      });
    });
  } else {
    cb('success');
  }
}