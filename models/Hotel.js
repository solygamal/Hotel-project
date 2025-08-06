
const hotels = [
  {
    id: 1,
    name: 'سانت ريجيس القاهره',
    location: 'cairo',
    rooms: 120,
    policy: 'Free cancellation'
  },
  {
    id: 2,
    name: 'فورس ز تون نايل بلازا',
    location: 'cairo',
    rooms: 80,
    policy: 'Non-refundable'
  },
  {
    id: 3,
    name: 'شيراتون القاهرة',
    location: 'cairo',
    rooms: 50,
    policy: 'Free breakfast'
  }
];

function createHotel(id, name, location, rooms, policy) {
  return {
    id,
    name,
    location,
    rooms,
    policy
  };
}

function addHotel(name, location, rooms, policy) {
  const newId = hotels.length > 0 ? Math.max(...hotels.map(h => h.id)) + 1 : 1;
  const newHotel = createHotel(newId, name, location, rooms, policy);
  hotels.push(newHotel);
  return newHotel;
}

module.exports = {
  hotels,
  createHotel,
  addHotel
};