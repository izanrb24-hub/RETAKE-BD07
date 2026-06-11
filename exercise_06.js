db.characters.find(
  {},
  { _id: 0, nickname: 1, class: 1, level: 1 }
).sort({ race: 1 })
