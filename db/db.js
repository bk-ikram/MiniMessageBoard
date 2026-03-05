const pool = require('./pool.js')

async function getAllMessages(){
  const results = pool.query('SELECT content AS "text", username as "user", added  FROM Messages;')
  return (await results).rows;
}

async function getMessageById(id){
  const results = pool.query('SELECT content AS "text", username as "user", added FROM Messages WHERE id = $1;',[id+1]);
  return (await results).rows[0];
};

async function addNewMessage(content,username){
  await pool.query('INSERT INTO Messages(content,username,added) VALUES ($1,$2,CURRENT_TIMESTAMP);'
                                ,[content,username])
}

module.exports =({
  getAllMessages,
  addNewMessage,
  getMessageById
})