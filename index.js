const { MongoClient } = require('mongodb');

const uri = 'mongodb://localhost:27017';

const client = new MongoClient(uri);


async function main(){
    try{
        
        await client.connect();
        const db = client.db('emailTest');
        const emails = db.collection('emails');

        await emails.createIndex(
            {
                subject: 1,
                to: 1,
                from: 1
            },
            {
                unique: true
            }
        );

        const email = {
            subject: 'Test 3',
            to: 'vaneycarolinne.vc@gmail.com',
            from: 'vaneycaroline@gmail.com',
            body: 'this is a text ...',
            cc: 'test@test.com',
            file: '.../.../img1.jpg',
            createdAt: new Date()
        }

        const result = await emails.insertOne(email);
        console.log('Email sent:', result.insertedId);

        const documents = await emails.find().toArray();
        console.log('Emails: ', documents);

    } catch (error) {
        if(error.code === 11000) {
            console.log('Duplicate key on Emails Collection');
        } else {
            console.error(error);
        }
    } finally {
        await client.close();
    }

}

main();