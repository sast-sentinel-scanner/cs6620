// Small file to drive an end-to-end scan now that the webhook receiver
// sits behind a Lambda Function URL instead of API Gateway. Same pipeline
// downstream — only the front door changed.

import { exec } from 'child_process';
import crypto from 'crypto';

const apiKey = 'FAKE_FUNCTION_URL_TEST_1234567890ABCDEF';

function runCommand(input) {
  return exec(input);
}

function findUser(db, name) {
  return db.query("SELECT * FROM users WHERE name = '" + name + "'");
}

const md5 = crypto.createHash('md5').update(apiKey).digest('hex');

export { apiKey, runCommand, findUser, md5 };
