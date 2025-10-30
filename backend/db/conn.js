    //connection 

    const{ Client }  =  require('pg');
    const client = new Client({
            user: 'postgres',
            password: '1234',
            host: 'localhost',
            port: 5434,
            database: 'blogapp',
});
   

    async function check() {
        //basically connect to the database
         await client.connect()
        // const res = await client.query('SELECT * from blogs')
        // console.log(res.rows[0]) // Hello world!
        // await client.end()
    }

    check();
    module.exports = client 