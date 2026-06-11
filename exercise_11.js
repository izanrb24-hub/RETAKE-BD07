db.characters.aggregate([
  { $match: { level: { $lt: 20 } } },
  { $sort: { nickname: 1 } }
])
