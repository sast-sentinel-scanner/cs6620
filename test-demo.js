import { exec } from 'child_process';
import crypto from 'crypto';

const apiKey = 'FAKE_DEMO_KEY_1234567890ABCDEF';

function runCmd(input) {
  return exec(input);
}

function findUser(db, name) {
  return db.query("SELECT * FROM users WHERE name = '" + name + "'");
}

const md5 = crypto.createHash('md5').update(apiKey).digest('hex');

export { apiKey, runCmd, findUser, md5 };