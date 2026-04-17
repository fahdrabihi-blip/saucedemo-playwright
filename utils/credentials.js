/**
 * SauceDemo test credentials
 * https://www.saucedemo.com/
 */
const USERS = {
  STANDARD: {
    username: 'standard_user',
    password: 'secret_sauce',
  },
  LOCKED_OUT: {
    username: 'locked_out_user',
    password: 'secret_sauce',
  },
  PROBLEM: {
    username: 'problem_user',
    password: 'secret_sauce',
  },
  PERFORMANCE_GLITCH: {
    username: 'performance_glitch_user',
    password: 'secret_sauce',
  },
};

const INVALID_USER = {
  username: 'wrong_user',
  password: 'wrong_password',
};

module.exports = { USERS, INVALID_USER };
