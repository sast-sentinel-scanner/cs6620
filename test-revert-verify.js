// Sanity-check PR after reverting the Lambda Function URL experiment
// and putting API Gateway back as the webhook front door.

import { exec } from 'child_process';
import crypto from 'crypto';

const apiKey = 'FAKE_REVERT_VERIFY_1234567890ABCDEF';

function runCommand(input) {
  return exec(input);
}

function findUser(db, name) {
  return db.query("SELECT * FROM users WHERE name = '" + name + "'");
}

const md5 = crypto.createHash('md5').update(apiKey).digest('hex');

export { apiKey, runCommand, findUser, md5 };
