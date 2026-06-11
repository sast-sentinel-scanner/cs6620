// Sample file to drive an end-to-end scan after the Fargate task was
// moved into private subnets behind a NAT Gateway. Outbound to ECR,
// S3, DynamoDB, and CloudWatch should route through the NAT.

import { exec } from 'child_process';
import crypto from 'crypto';

// HARDCODED_SECRET
const hardcodedKey = 'FAKE_VPC_TEST_KEY_1234567890ABCDEF';

// INSECURE_FUNCTION
function runCommand(input) {
  return exec(input);
}

// SQL_INJECTION
function findOrder(db, orderId) {
  return db.query("SELECT * FROM orders WHERE id = '" + orderId + "'");
}

// WEAK_CRYPTO
const sha1 = crypto.createHash('sha1').update(hardcodedKey).digest('hex');

export { hardcodedKey, runCommand, findOrder, sha1 };
