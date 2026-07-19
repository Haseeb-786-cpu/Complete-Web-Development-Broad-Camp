//Starting commands

//show dbs 
//use harrykart 
//show collections

db.find.items({price :22000})

//deleting items from the mongodb data base
db.items.deleteOne({price: 22000})

// deleteone will delete the mactching entry and will delete the first entry in case of multi document match 
db.items.deleteMany({price: 22000})