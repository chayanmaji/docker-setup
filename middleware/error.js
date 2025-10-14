const logger = require('./logger');

module.exports = function(err, req, res, next) {
    logger.log('error', err);
    return res.status(500).send('Something went wrong!');
}