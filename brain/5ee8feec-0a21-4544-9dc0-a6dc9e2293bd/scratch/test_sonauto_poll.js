const apiKey = 'sksonauto_f_xoo5IVOfUO9yZuwM_Q_3ZFtH63PMoevoC3t_ZjtliWyZ_T';
const taskId = '034162f7-6ce6-43a3-9800-af373e7fe9e7';

const delay = (ms) => new Promise((res) => setTimeout(res, ms));

async function poll() {
  let status = 'GENERATING';
  while (status === 'GENERATING' || status === 'PENDING') {
    console.log('Polling status...');
    const statusResponse = await fetch(
      `https://api.sonauto.ai/v1/generations/status/${taskId}`,
      {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
        },
      }
    );
    const statusText = (await statusResponse.text()).trim().toUpperCase().replace(/"/g, '');
    status = statusText;
    console.log('Status is:', status);

    if (status === 'SUCCESS' || status === 'COMPLETED' || status === 'COMPLETE') {
      const genResponse = await fetch(
        `https://api.sonauto.ai/v1/generations/${taskId}`,
        {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${apiKey}`,
          },
        }
      );
      const genData = await genResponse.json();
      console.log('COMPLETED Gen Data:', JSON.stringify(genData, null, 2));
      break;
    } else if (status === 'FAILED' || status === 'FAILURE' || status === 'ERROR') {
      console.log('Failed!');
      break;
    }
    await delay(5000);
  }
}

poll();
