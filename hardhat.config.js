require('@nomiclabs/hardhat-waffle');
require('@nomiclabs/hardhat-etherscan');
require('solidity-coverage');
require('hardhat-contract-sizer');

/* eslint-disable no-undef */
const {
  TASK_COMPILE_SOLIDITY_GET_SOURCE_PATHS,
} = require('hardhat/builtin-tasks/task-names');

subtask(TASK_COMPILE_SOLIDITY_GET_SOURCE_PATHS).setAction(
  async (_, __, runSuper) => {
    const paths = await runSuper();
    return paths; //.filter((p) => /.*IntegerSet.*/.test(p));
  }
);

module.exports = {
  paths: {
    tests: './test/facets/_prizma',
    sources: './contracts',
  },
  solidity: {
    version: '0.8.20',
    evmVersion: 'Constantinople',
    settings: {
      optimizer: {
        enabled: true,
        runs: 200,
      },
      outputSelection: { '*': { '*': ['*'], '': ['*'] } },
    },
  },
  mocha: {
    timeout: 100000000,
  },
};
