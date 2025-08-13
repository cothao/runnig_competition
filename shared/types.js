// Type definitions as JSDoc comments for reference

/**
 * @typedef {Object} User
 * @property {string} id
 * @property {string} name
 * @property {string} [avatar]
 * @property {number} todaySteps
 * @property {number} weeklySteps
 * @property {number} totalSteps
 * @property {string} teamId
 */

/**
 * @typedef {Object} Team
 * @property {string} id
 * @property {string} name
 * @property {'red'|'blue'} color
 * @property {User[]} users
 * @property {number} todayTotalSteps
 * @property {number} weeklyTotalSteps
 * @property {number} totalSteps
 */

/**
 * @typedef {Object} DailyMatchup
 * @property {string} id
 * @property {string} date
 * @property {User} team1User
 * @property {User} team2User
 * @property {string} [winner] - userId of winner, undefined if tie or not finished
 * @property {number} team1Steps
 * @property {number} team2Steps
 */

/**
 * @typedef {Object} AppData
 * @property {Team[]} teams
 * @property {DailyMatchup} todaysMatchup
 * @property {DailyMatchup[]} previousMatchups
 */

// Export empty object since we're just using this for type documentation
export {};
