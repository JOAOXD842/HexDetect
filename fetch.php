<?php
$client = new Client();
$headers = [
  'ApiKey' => '1870b2ba-80d3-4246-b74a-ceadf8819a6d',
  'Content-Type' => 'application/json'
];
$body = '{
  "input_text": "Fala Mano"
}';
$request = new Request('POST', 'https://api.zerogpt.com/api/detect/detectText', $headers, $body);
$res = $client->sendAsync($request)->wait();
echo $res->getBody();