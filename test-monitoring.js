// Small file to drive a scan that populates the CloudWatch dashboard
// with Container Insights CPU/memory metrics and Step Functions duration.

import { exec } from 'child_process';
import crypto from 'crypto';

const apiKey = 'FAKE_MONITORING_KEY_1234567890ABCDEF';

function runCommand(input) {
  return exec(input);
}

function findUser(db, name) {
  return db.query("SELECT * FROM users WHERE name = '" + name + "'");
}

const md5 = crypto.createHash('md5').update(apiKey).digest('hex');

export { apiKey, runCommand, findUser, md5 };
