# db.users.insertOne({name: 'aman'});
# db.users.insertMany([{name: 'aman', age: 24}, {name: 'jain', age: 56}])


# db.users.updateOne(
#     {_id: ObjectId("6dfdsfds")},
#     { $set: {aman: "naman"}}
# )

# db.users.updateMany(
#     { status: "active" },
#     {$set: {status: "active"}}
# )

# db.users.findOneAndUpdate(
#     { status: "active" },
#     {$set: {status: "active"}},
#     {returnDocument: "after"}
# )



# db.users.deleteOne(
#     {_id: ObjectId("")}
# )

# db.users.deleteMany({
#     status: "inactive"
# })

# db.users.findOneAndDelete({
#      status: "inactive"
# })


# db.users.find();
# db.users.find({age: 23})
# db.users.findOne({_id: 13});





# db.users.find({
#     age: {$lt: 30}
#     age: {$gt: 30}
#     age: {$gte: 30}
#     age: {$lte: 30}
#     age: {$eq: 30}
#     age: {$ne: 30}
#     age: {$in: [20, 30, 40]}
#     age: {$nin: [20, 30, 40]}
# })