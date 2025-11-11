const express = require('express');
const path = require('path');

const app = express();
const port = process.env.PORT || 8080;

// 'img' 폴더와 루트 폴더('.')에 있는 정적 파일들을 사용하도록 설정
app.use('/img', express.static(path.join(__dirname, 'img')));
app.use(express.static(path.join(__dirname, '')));

// 기본 경로('/')로 접속하면 index.html 파일을 보냄
app.get('/', function(req, res) {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// main.html 경로
app.get('/main.html', function(req, res) {
  res.sendFile(path.join(__dirname, 'main.html'));
});

app.listen(port);
console.log('Server started at http://localhost:' + port);