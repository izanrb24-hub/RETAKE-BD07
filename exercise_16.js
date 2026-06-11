db.characters.aggregate([
  { $group: { _id: "$server", totalCharacters: { $sum: 1 } } },
  { $project: { _id: 0, server: "$_id", totalCharacters: 1 } },
  { $out: "Servers" }
])
