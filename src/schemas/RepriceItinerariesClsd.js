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

// --- Begin: Reprice Itineraries Schema --- //
const schema = new Schema({
  _id: {type: String, default: uuidv4()},
  bookingId: {type: String, required: true}, // "BOOKING ID / Itinerary ID",
  rpReqBody: {type: Object, required: true}, // "Itinerary Request Body",
  rpRes: {type: Array, required: true}, // "RePrice Itinerary Response",
  tfAmt:  {type: Array, required: true}, // "Travallers Fare Amount",
  status: {type: String, required: true}, // Status: 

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
}, {collection: config.collRepriceItinerariesClsd});

schema.index({delFlag: -1, bookingId: 1, status: 1});

module.exports = mongoose.model(config.collRepriceItinerariesClsd, schema);
// --- End: Reprice Itineraries Schema --- //
