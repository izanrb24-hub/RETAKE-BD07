db.characters.find(
  {},
  { _id: 0, nickname: 1, level: 1 }
).sort({ level: -1 }).limit(3)
