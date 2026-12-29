
function getAwsClientConfig() {
  const s1 = process.env.ACCESS_KEY_ID;
  const s2 = process.env.SECRET_ACCESS_KEY;

if(s1 ===undefined || s2===undefined){
  console.log("No reading")
}
  const credentials = {
    accessKeyId: s1,
    secretAccessKey: s2
  };
  
  console.log({
  regionLoaded: !!process.env.REGION,
  accessKeyLoaded: !!process.env.ACCESS_KEY_ID,
  secretKeyLoaded: !!process.env.SECRET_ACCESS_KEY

  });
  

  return { region: process.env.REGION, credentials };
}

module.exports = { getAwsClientConfig };
