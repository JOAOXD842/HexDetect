
// Example API call
const response = await fetch('https://api.detecting-ai.com/api/detect/', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-API-Key': '99b6013ccbfe4b8758b7ea4f33a16eb54d1fe21664770d7a47dfe77fa2c4f373'
    },
    body: JSON.stringify({
      "text": "Hello I am checking text with ai detector",
      "version": "v1"
    })
  });
  
  const result = await response.json();
  console.log(result.data);