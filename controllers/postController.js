const postService = require('../services/postServices');

exports.getPosts = (req, res) => {
  const page = parseInt(req.query.page);
  const limit = parseInt(req.query.limit);
  
  const result = postService.getPosts(page, limit);
  res.json(result);
};

exports.searchPosts = (req, res) => {
  const { location, name } = req.query;
  const page = parseInt(req.query.page) || PAGINATION.DEFAULT_PAGE;
  const limit = parseInt(req.query.limit) || PAGINATION.DEFAULT_LIMIT;

  
  const result = hotelService.searchPosts({ location, name }, page, limit);
  res.json(result);
};