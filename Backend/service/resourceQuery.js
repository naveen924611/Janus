const { ResourceExplorer2Client ,SearchCommand} = require("@aws-sdk/client-resource-explorer-2");

const {getAwsClientConfig} =require('../Config/connection');

const getAllResourcesList = async()=>{
    const client  = new ResourceExplorer2Client(getAwsClientConfig());
     const services = {};
    let nextToken;
    try{
  do {
      const result = await client.send(
        new SearchCommand({
          QueryString: '*',
          NextToken: nextToken
        })
      );

      for (const resource of result.Resources ?? []) {
        const service = resource.Service ?? 'unknown';

        services[service] = (services[service] ?? 0) + 1;
      }

      nextToken = result.NextToken;
    } while (nextToken);
    return services;
}catch(error){
    console.error("Resource Explorer search failed:", error.name, error.message);
    throw error;
}finally{
    client.destroy();
    }
}

module.exports = {
    getAllResourcesList
}
