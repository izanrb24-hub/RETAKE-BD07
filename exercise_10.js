db.characters.updateMany(
  {},
  { $rename: { origin: "city" } }
)
