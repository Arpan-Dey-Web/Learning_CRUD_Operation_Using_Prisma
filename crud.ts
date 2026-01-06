import { prisma } from "./lib/prisma";

async function run() {
    // const createUser = await prisma.user.create(
    //     {
    //         data: {
    //             name: "Jhankar Mahbub ",
    //             email: "jhankarmahbub@gmail.com",

    //         }
    //     }
    // )

    // console.log("user created", createUser);

    // post create for id 1
    // const createPost = await prisma.post.create({
        // data: {
            // title: "This is title",
            // content: "this is a biggggg content",
            // authorID: 1
        // }
    // })
    // console.log("post created", createPost);
    // profile create for user 
    // const createProfile = await prisma.profile.create({
        // data: {
            // bio: "Full stack developer",
            // userID: 1
// 
        // }
    // })
    // console.log("user Profile Created", createProfile);


    // get all user
    // const users = await prisma.user.findMany(
        // {
            //TODO Ekane hoi include use korbo na hoi select use korbo
            // include: {
            //     posts: true,
            //     profile: true
            // }
 
            //TODO select ta beshi preferable bcz eta diye user sob details dekte parbo
            
    //         select: {
    //             id: true,
    //             name: true,
    //             email: true,
    //             posts: true,
    //             profile: true
    //         }

    //     }
    // )
    // console.dir(users, { depth: Infinity });

    // delete user
    //TODO J user k delete korte cacchi tar jodi r post, profile r kono data take taile user delete korar age tar post , profile delete korte hobe. r jodi na take taile easyle delete hoye jabe. 
    // const deleteUser = await prisma.user.delete({
    //     where: {
    //         id: 2
    //     }
    // })
    
    // upser user find user if not find than update or create user
    // const upsertUser = await prisma.user.upsert({
    //     where: {
    //         email: "arpandey.web@gmail.com",
    //     },
    //     update: {
    //         name: "Arpan Dey"
    //     },
    //     create: {
    //         name: "ARPAN DEY",
    //         email : "arponthelearner@gmail.com"
    //     }
    // })
    
    // console.log(upsertUser);
    
    
}

run()


