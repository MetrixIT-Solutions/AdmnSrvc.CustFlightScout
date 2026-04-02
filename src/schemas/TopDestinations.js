/**
 * Copyright (C) Skillworks IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Jan 2023
 */

var config = require('config');
var mongoose = require('mongoose');
var {v4: uuidv4} = require('uuid');

mongoose.createConnection(config.mongoDBConnection);
const Schema = mongoose.Schema;

// --- Begin: Customers Top Destinations Schema --- //
const schema = new Schema({
  _id: {type: String, default: uuidv4()},

  cabinClass: {type: String, required: true}, // "ECONOMY",
  paxInfo: {
    adult: {type: String, required: true}, // "1",
    child: {type: String, required: true}, // "0",
    infant: {type: String, required: true}, // "0"
  },

  routesStr: {type: String, required: true}, // From City Code - To City Code , HYD-DFW
  routeInfos: [{
    fCity: {type: String, required: true}, //From City
    tCity: {type: String, required: true}, // To City
    fAirportCode: {type: String, required: true}, //From City Code
    tAirportCode: {type: String, required: true}, //To City Code
    fAirportName: {type: String, required: true}, // From City Name
    tAirportName: {type: String, required: true}, // To City Name
    fCountry: {type: String, required: true}, // From City Country
    tCountry: {type: String, required: true}, // To City Country
    tDate: {type: String, required: false},  // Travel Date
  }],

  status: {type: String, required: true}, // Active, Inactive
  sut:  {type: String, required: true}, // Search User Type: Regular, Student, IT Serve
  sType:  {type: String, required: true}, // Search Type: IND - USA
  tType: {type: String, required: true}, // Travel Type: One Way, Round Trip, Multicity

  lot: {type: Number, required: false}, // Layover Time in minutes
  dur: {type: Number, required: false}, // Travel Duration in minutes
  tDur: {type: Number, required: false}, // Total Duration: lot+dur
  noOfStops: {type: Number, required: false}, // No of Stops
  cCode: {type: String, required: false}, // Currency Code -USD
  bf: {type: Number, required: false}, // Base Fare
  bft: {type: Number, required: false}, // Base Fare Taxes
  nbf: {type: Number, required: false}, // Net/Total Base Fare
  ccFee: {type: Number, required: false},
  ccFeePer: {type: Number, required: false}, // Credit Card Fee Percentage
  ccMax: {type: Number, required: false},
  paxType: {type: String, required: false}, //Adult ADT

  mf: {type: Number, required: false}, // Market Fare
  mft: {type: Number, required: false}, // Market Fare Taxes
  nmf: {type: Number, required: false}, // Net/Total Market Fare
  tbf: {type: Number, required: false}, // Traveller Base Fare
  tbft: {type: Number, required: false}, // Traveller Base Fare Taxes
  ntbf: {type: Number, required: false}, // Net/Total Traveller Base Fare

  delFlag: {type: Boolean, default: false}, // Deleted Flag
  cuType: {type: String, required: true}, // Created User Type
  cUser: {type: String, required: true, trim: true}, // Created Users._id
  cuName: {type: String, required: true}, // Created Users.pName
  cDtStr: {type: String, required: true}, // Date & Time String - Format = YYYY-MM-DD HH:mm:ss
  cDtNum: {type: Number, required: true}, // Date & Time Number
  uuType: {type: String, required: true}, // Updated User Type
  uUser: {type: String, required: true, trim: true}, // Updated Users._id
  uuName: {type: String, required: true}, // Updated Users.pName
  uDtStr: {type: String, required: true}, // Date & Time String - Format = YYYY-MM-DD HH:mm:ss
  uDtNum: {type: Number, required: true}, // Date & Time Number
});

schema.index({delFlag: -1, status: 1, sType: 1});
schema.index({cDtStr: -1, uDtStr: -1});

module.exports = mongoose.model(config.collTopDestinations, schema);
// --- End: Customers Top Destinations Schema --- //
