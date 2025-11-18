const express = require('express');
const router = express.Router();


// Get users listen
router.get("/", function(req, res, next){
  res.send('유튜브 페이지')
});
router.get("/youtube1", function(req, res, next){
  res.render('index', {title: '인기 동영상', pageName: 'pages/youtube/youtube1.ejs'})
});

router.get("/youtube2", function(req, res, next){
  res.render('index', {title: '동영상 검색', pageName: 'pages/youtube/youtube2.ejs'})
});

router.get("/youtube3", function(req, res, next){
  res.render('index', {title: '쇼츠검색', pageName: 'pages/youtube/youtube3.ejs'})
});

module.exports = router;