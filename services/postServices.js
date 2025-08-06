const hotels = require('../models/Hotel');
const { PAGINATION } = require('../config/constants');

function paginate(items, page, limit) {
  const startIndex = (page - 1) * limit;
  const endIndex = page * limit;

  const results = {
    totalItems: items.length,
    totalPages: Math.ceil(items.length / limit),
    currentPage: page,
    items: items.slice(startIndex, endIndex)
  };

  if (endIndex < items.length) {
    results.next = { page: page + 1, limit };
  }

  if (startIndex > 0) {
    results.previous = { page: page - 1, limit };
  }

  return results;
}

function getAllHotels(page = PAGINATION.DEFAULT_PAGE, limit = PAGINATION.DEFAULT_LIMIT) {
  return paginate(hotels, page, limit);
}

function searchHotels({ location, name }, page = PAGINATION.DEFAULT_PAGE, limit = PAGINATION.DEFAULT_LIMIT) {
  let filteredHotels = hotels;
  
  if (location) {
    filteredHotels = filteredHotels.filter(hotel => 
      hotel.location.toLowerCase().includes(location.toLowerCase())
    );
  }
  
  if (name) {
    filteredHotels = filteredHotels.filter(hotel => 
      hotel.name.toLowerCase().includes(name.toLowerCase())
    );
  }

  return paginate(filteredHotels, page, limit);
}

module.exports = {
  getAllHotels,
  searchHotels
};