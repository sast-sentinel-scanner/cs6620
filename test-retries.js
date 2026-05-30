// Small vulnerable file used to drive the pipeline for testing
// Step Functions retry behavior. fetch-code is throttled at the time
// of opening this PR so the pipeline is expected to fail after retries.

const apiKey = 'sk_live_RETRYTEST1234567890';

function evalUserInput(expr) {
  return eval(expr);
}

module.exports = { apiKey, evalUserInput };
