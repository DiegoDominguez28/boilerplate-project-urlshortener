require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
const https = require('node:https');
const { url } = require('node:inspector');
app.use(express.urlencoded({ extended: true }));

// Basic Configuration
const port = process.env.PORT || 3000;

app.use(cors());

app.use('/public', express.static(`${process.cwd()}/public`));

app.get('/', function(req, res) {
  res.sendFile(process.cwd() + '/views/index.html');
});

// Your first API endpoint
app.get('/api/hello', function(req, res) {
  res.json({ greeting: 'hello API' });
});

app.listen(port, function() {
  console.log(`Listening on port ${port}`);
});
const short_url =[];
app.post('/api/shorturl', function(req, res) {
  // code here
  const original_url = req.body.url;
  console.log(original_url);
  try{
   const parsUrl = new URL(original_url);
   if(parsUrl.protocol !== 'http:' && parsUrl.protocol !== 'https:'){
    return res.json({ error: 'invalid url' });
   }
   short_url.push(original_url);
   const shortID = short_url.length-1;
   res.json({ original_url: original_url, short_url: shortID });    
  }
  catch(err){
    return res.json({ error: 'invalid url' });
  }
});
app.get('/api/shorturl/:id', function(req, res) {
  // Your code goes here
  const id = req.params.id;
const originalUrl = short_url[id];
  if(originalUrl){
    res.redirect(originalUrl  );
  } 
  else{
    res.json({ error: 'short url not found' });
  }
});