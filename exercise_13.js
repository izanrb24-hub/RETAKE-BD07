db.characters.aggregate([
  { $sort: { class: 1, level: 1 } },
  { $group: { _id: "$class", character: { $first: "$$ROOT" } } },
  {
    $project: {
      _id: 0,
      class: "$_id",
      nickname: "$character.nickname",
      level: "$character.level"
    }
  },
  { $sort: { class: 1 } }
])
