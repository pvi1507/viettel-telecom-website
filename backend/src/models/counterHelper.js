const Counter = require("./mongo/Counter");

async function getNextId(collectionName) {
  const counter = await Counter.findOneAndUpdate(
    { _id: collectionName },
    { $inc: { seq: 1 } },
    {
      new: true,
      upsert: true,
      setDefaultsOnInsert: true,
    },
  );

  return counter.seq;
}

module.exports = { getNextId };
