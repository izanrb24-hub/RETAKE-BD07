db.characters.aggregate([
  { $group: { _id: "$class", totalCharacters: { $sum: 1 } } },
  { $project: { _id: 0, class: "$_id", totalCharacters: 1 } },
  { $sort: { class: 1 } }
])
