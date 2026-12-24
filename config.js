const path = require('path');
const fs = require('fs');
const os = require('os');

const enableWorkers = os.cpus().length !== 1;

module.exports = {
    //// HOSTING CONFIGURATION ////

    bindingAddress: '0.0.0.0',
    port: process.env.PORT || 8080,
    crossDomainPort: null,
    useProxy: false,

    // Force HTTPS protocol behind Render's reverse proxy so URL shuffling and sessions never 404
    getServerInfo: (req) => ({
        hostname: req.headers.host,
        port: 443,
        protocol: 'https:'
    }),

    // Trust Render's proxy headers
    trustProxy: true,

    // Disable URL shuffling by default (avoids Render path-rewriting 404s)
    disableUrlShuffling: false,

    //// APPLICATION CONFIGURATION ////

    password: null,
    disableLocalStorageSync: false,
    restrictSessionToIP: false,
    diskJsCachePath: path.join(__dirname, '../cache-js'),
    jsCache: new (require('./MemoryJsCache'))(),

    // Keep workers at 1 for Render's 512MB free tier so it doesn't crash on RAM
    workers: 1,

    //// LOGGING CONFIGURATION ////
    logLevel: 'debug',
    generatePrefix: (level) => `[${new Date().toISOString()}] [${level.toUpperCase()}] `
};

if (fs.existsSync(path.join(__dirname, '../config.js')))
    Object.assign(module.exports, require('../config.js'));
