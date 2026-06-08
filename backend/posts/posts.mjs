import express from "express"
import db from "../db/conn.mjs"

const router = express.Router();

const dbo = db;


router.get("/", async (req, res) =>{
    let collection = await db.collection("posts")
    let results = await collection.find({}).limit(50).toArray();
    res.send(results).status(200);
})

router.get('/:id', async (req, res)=>{
    let collection = await db.collection("posts")
    let query = {_id: ObjectId(req.params.id)};
    let result = await collection.findOne(query);
    if (!result) res.send("Not Found").status(404);
    else res.send(result).status(200);
});

//add a new document to collection
router.post("/", async (req, res)=>{
    let collection = await db.collection("posts");
    let newDocument = req.body;
    newDocument.data = new Date();
    let result = await collection.insertOne(newDocument);
    res.send(result).status(204);
})

// Delete an entry
router.delete("/:id", async (req, res) => {
  const query = { _id: ObjectId(req.params.id) };
  const collection = db.collection("posts");
  let result = await collection.deleteOne(query);
  res.send(result).status(200);
});

export default router