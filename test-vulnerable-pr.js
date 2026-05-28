// Sample file with intentionally vulnerable patterns to validate the
// SAST scanner end-to-end via a PR webhook.

import { exec } from 'child_process';
import crypto from 'crypto';

// HARDCODED_SECRET
const apiKey = 'sk_live_1234567890ABCDEFGHIJ';
const dbPassword = 'admin12345';

// INSECURE_FUNCTION
function runUserCommand(userInput) {
  return exec(userInput);
}

function evaluateExpression(expr) {
  return eval(expr);
}

// SQL_INJECTION
function findUserByEmail(db, email) {
  return db.query("SELECT * FROM users WHERE email = '" + email + "'");
}

// INSECURE_RANDOM
const sessionToken = Math.random().toString(36).slice(2);

// WEAK_CRYPTO
const passwordHash = crypto.createHash('md5').update(dbPassword).digest('hex');

export {
  apiKey,
  runUserCommand,
  evaluateExpression,
  findUserByEmail,
  sessionToken,
  passwordHash,
};
