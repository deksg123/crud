const mysql = require(mysql2);

const pool = mysql.createPool({
    user: 'root',
    password: '',
    database: 'crud'
})

module.export = pool.promise()