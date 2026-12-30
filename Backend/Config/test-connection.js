

const { STSClient, GetCallerIdentityCommand } = require('@aws-sdk/client-sts');
const { getAwsClientConfig } = require('./connection');
async function testConnection() {
  let client;
  try {
    const config = getAwsClientConfig();
    client = new STSClient(config);
    const identity = await client.send(new GetCallerIdentityCommand({}));
    // console.log('AWS connection successful.');
    // console.log('Account:', identity.Account);
    // console.log('ARN:', identity.Arn);
    // console.log('User ID:', identity.UserId);
    return identity;
  } catch (error) {
    console.error('AWS connection failed:', error.message);
    if (error.name) console.error('Error type:', error.name);
    process.exitCode = 1;
  } finally {
    client?.destroy();
  }
}
module.exports = {testConnection};
