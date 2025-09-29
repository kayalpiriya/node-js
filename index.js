import express from 'express';
import fs from 'fs'


const app = express();
app.use(express.json());
// const books = [
//     {id: 1 , name: "1984"},
//     {id:2 , name: "money"},
// ];

app.get('/books', (req, res) => {
    res.setHeader('Content-Type', 'application/json');

    const data = fs.readFileSync("book.json", { encoding: 'utf-8', flag: 'r' })
    const reponseData = JSON.parse(data);
    res.json(reponseData);


});
app.get('/books/:id', (req, res) => {
    const id = parseInt(req.params.id);
    console.log(typeof id);
    const data = fs.readFileSync("book.json")
    const reponseData = JSON.parse(data);

    const filtereData = reponseData.filter((item) => {
        if (item.id === id) {
            return item;
        }
    })
    res.json(filtereData);

})


app.post('/books/', (req, res) => {
    const reqBody = req.body
    console.log(reqBody);


    const data = fs.readFileSync("book.json")
    const reponseData = JSON.parse(data);

    reponseData.push(reqBody)

    fs.writeFileSync('book.json', JSON.stringify(reponseData));

    res.send(reqBody);

})


app.delete('/books/:id', (req,res)=>{
    const id = parseInt(req.params.id);

    
    const data = fs.readFileSync("book.json")
    const reponseData = JSON.parse(data);
    
    const index = reponseData.findIndex((item) => item.id === id)

    reponseData.splice(index,1)

    fs.writeFileSync('book.json', JSON.stringify(reponseData));

    res.send({
        message:"book deleted"
    })
})

app.put('/books/:id', (req,res)=>{
    const reqId = parseInt(req.params.id);
    const reqBody = req.body

    const data = fs.readFileSync("book.json")
    const reponseData = JSON.parse(data);


    let filtereData = reponseData.filter((item) => {
        if (item?.id === reqId) {
            return item;
        }
    })
filtereData ={...filtereData[0],...reqBody}

const index = reponseData.findIndex((item) => item.id === reqId)

reponseData[index] = filtereData;

fs.writeFileSync('book.json', JSON.stringify(reponseData));

res.send(reqBody)

})




app.listen(3000, () => {
    console.log('server running at http://localhost:3000/');
}
);