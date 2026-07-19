
//Starting commands

//show dbs 
//use harrykart 
//show collections

db.item.find()
db.items.updateOne({name: "Moto 30s"}, {$set: {price: 2}})
db.item.find()
db.items.updateMany({name: "Moto 30s"}, {$set: {price: 3, rating: 1}})

