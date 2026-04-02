/**
 * Copyright (C) Skillworks IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Jan 2023
 */

const { v4: uuidv4 } = require('uuid');
var moment = require('moment');

const CommonSrvc = require('../services/CommonSrvc');

const cuName = 'Guest'
const userType = 'Customer';

const setMondiData = (travelType, reqBody) => {
  const PaxDetails = { NoOfAdults: { count: reqBody.paxInfo.adult }, NoOfInfants: { count: reqBody.paxInfo.infant, age: 0 }, NoOfChildren: { count: reqBody.paxInfo.child, age: 0 } }; const dtkData = travelType == 'Multicity' ? { DTK: true } : {}
  const OriginDestination = setOriginalDestinationData(reqBody);
  const obj = {
    OtherInfo: { RequestedIP: "192.168.11.239", TransactionId: "123456" }, CurrencyInfo: { CurrencyCode: "USD" }, PaxDetails, OriginDestination, Incremental: false, NearLocations: true, BrandedFares: true, ...dtkData
  }
  return obj
}

const setTopDestinationsData = (search, resData) => {
  const data = setDataForDestinations(search, resData);
  return data
}

const getItryQry = () => {
  const expTime = moment().subtract(12, 'hours').format('YYYY-MM-DD HH:mm:ss');
  return { delFlag: false, cDtStr: { '$lt': expTime } }
}

const getTopDestinationsData = (reqData) => {
  const query = {
    cabinClass: reqData.cabinClass,
    tType: reqData.tType,
    sut: reqData.sut,
    sType: reqData.sType,
    routesStr: reqData.routesStr
  };
  const updateObj = {
    routeInfos: reqData.routeInfos,
    lot: reqData.lot,
    dur: reqData.dur,
    tDur: reqData.tDur,
    noOfStops: reqData.noOfStops,
    cCode: reqData.cCode,
    bf: reqData.bf,
    bft: reqData.bft,
    nbf: reqData.nbf,
    ccFee: reqData.ccFee,
    ccFeePer: reqData.ccFeePer,
    ccMax: reqData.ccMax,
    paxType: reqData.paxType,

    mf: reqData.mf,
    mft: reqData.mft,
    nmf: reqData.nmf,
    tbf: reqData.tbf,
    tbft: reqData.tbft,
    ntbf: reqData.ntbf,
    uDtStr: reqData.uDtStr,
    uDtNum: reqData.uDtNum
  };

  return {query, updateObj};
}

const delItnryQry = (_id) => {
  return {delFlag: false, _id};
}

const setRpItnryClsdData = (data) => {
  const currentUTC = CommonSrvc.currUTCObj();
  return {
    _id: data._id,
    bookingId: data.bookingId,
    rpReqBody: data.rpReqBody,
    rpRes: data.rpRes,
    tfAmt: data.tfAmt,
    status: data.status,
    cuType: data.cuType,
    cUser: data.cUser,
    cuName: data.cuName,
    cDtStr: data.cDtStr,
    cDtNum: data.cDtNum,
    uuType: data.uuType,
    uUser: data.uUser,
    uuName: data.uuName,
    uDtStr: currentUTC.currUTCDtTmStr,
    uDtNum: currentUTC.currUTCDtTmNum
  };
}
module.exports = {
  setMondiData, setTopDestinationsData, getItryQry, getTopDestinationsData, delItnryQry, setRpItnryClsdData
};

const setOriginalDestinationData = (reqBody) => {
  const routeInfos = reqBody.routeInfos;
  const result = routeInfos.map((item) => {
    const parts = item.tDate.split('-');
    const DepartureTime = `${parts[2]}/${parts[1]}/${parts[0]}`;
    return ({
      DepartureLocationCode: item.fAirportCode, ArrivalLocationCode: item.tAirportCode, DepartureTime, CabinClass: reqBody.cabinClass === 'ECONOMY' ? 'E' : reqBody.cabinClass === 'PREMIUM ECONOMY' ? 'P' : reqBody.cabinClass == "FIRST" ? 'F' : 'B'
    })
  })
  return result
}


const setDataForDestinations = (search, resData) => {
  const routeInfos = search.routeInfos;
  let routesStr = ''
  routeInfos && routeInfos.length && routeInfos.map((item, i, arr) => routesStr += item.fAirportCode + '-' + item.tAirportCode + (i > 0 && i < arr.length ? ',' : ''))
  const currentUTC = CommonSrvc.currUTCObj();
  const data1 = resData.brandFares;

  const fareData = data1.sort((a, b) => a.Fares[0].BaseFare - b.Fares[0].BaseFare);
  const data = fareData[0].Fares.length > 1 ? fareData[0].Fares.filter(item => item.PaxType == 'ADT') : fareData[0].Fares;
  const priceInfoData = data[0];
  const flightSegment = resData.Citypairs[0] && resData.Citypairs[0].FlightSegment;

  const totalTime = flightSegment && flightSegment.length > 0 ? flightSegment.map(item2 => item2.DurationInMinutes) : []
  const tDuration = totalTime && totalTime.length > 0 ? totalTime.reduce((time1, time2) => time1 + time2, 0) : 0;
  const convertedTime = flightSegment && flightSegment.length > 0 && flightSegment.map(item1 => ({
    loTime: item1.LayoverTime ? item1.LayoverTime.split(' ').reduce((total, part) => total + (part.includes('H') ? parseInt(part) * 60 : parseInt(part)), 0) : 0
  }));

  const loTime = convertedTime && convertedTime.length > 0 ? convertedTime.map(item3 => item3.loTime ? item3.loTime : 0) : []
  const lot = loTime && loTime.length > 0 ? loTime.reduce((time1, time2) => time1 + time2, 0) : 0;
  const totalDuration = tDuration + lot;

  const _id = uuidv4();

  return {
    _id: uuidv4(),

    cabinClass: search.cabinClass,

    paxInfo: search.paxInfo,

    status: 'Active',
    sut: search.sut == 'regular' ? 'Regular' : search.sut == 'itserve' ? 'IT Serve' : 'Student',
    sType: search.sType,

    routesStr,
    routeInfos,

    tType: search.tType,

    lot,
    dur: tDuration,
    tDur: totalDuration,
    noOfStops: resData.Citypairs[0].NoOfStops,
    cCode: priceInfoData.CurrencyCode,
    bf: priceInfoData.BaseFare,
    bft: priceInfoData.Taxes,
    nbf: (priceInfoData.BaseFare + priceInfoData.Taxes),
    ccFee: priceInfoData.CCFee,
    ccFeePer: priceInfoData.CCFeePercentage,
    ccMax: priceInfoData.CCMax,
    paxType: priceInfoData.PaxType,

    mf: priceInfoData.marketFare,
    mft: priceInfoData.MarketTaxes,
    nmf: (priceInfoData.marketFare + priceInfoData.MarketTaxes),
    tbf: priceInfoData.TravellerBaseFare,
    tbft: priceInfoData.TravellerTaxes,
    ntbf: (priceInfoData.TravellerBaseFare + priceInfoData.TravellerTaxes),

    cuType: userType,
    cUser: _id,
    cuName: cuName,
    cDtStr: currentUTC.currUTCDtTmStr,
    cDtNum: currentUTC.currUTCDtTmNum,
    uuType: userType,
    uUser: _id,
    uuName: cuName,
    uDtStr: currentUTC.currUTCDtTmStr,
    uDtNum: currentUTC.currUTCDtTmNum
  }
}

