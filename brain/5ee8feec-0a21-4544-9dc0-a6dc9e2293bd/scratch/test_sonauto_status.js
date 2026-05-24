const apiKey = 'sksonauto_f_xoo5IVOfUO9yZuwM_Q_3ZFtH63PMoevoC3t_ZjtliWyZ_T';
const taskId = '034162f7-6ce6-43a3-9800-af373e7fe9e7'; // from previous run

async function testStatus() {
  try {
    const statusResponse = await fetch(
      `https://api.sonauto.ai/v1/generations/status/${taskId}`,
      {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
        },
      }
    );
    console.log('Status Response Code:', statusResponse.status);
    const statusText = await statusResponse.text();
    console.log('Status Response Body:', statusText);

    if (statusResponse.ok && (statusText.includes('SUCCESS') || statusText.includes('COMPLETED') || statusText.includes('COMPLETE') || statusText.includes('success'))) {
      const genResponse = await fetch(
        `https://api.sonauto.ai/v1/generations/${taskId}`,
        {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${apiKey}`,
          },
        }
      );
      console.log('Gen Response Code:', genResponse.status);
      const genData = await genResponse.json();
      console.log('Gen Response Body:', JSON.stringify(genData, null, 2));
    }
  } catch (error) {
    console.error('Fetch error:', error);
  }
}

testStatus();
