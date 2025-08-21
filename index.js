import 'dotenv/config'
// params.id used to grab id from urls simple as that
import express from "express";
import logger from "./loggger.js";
import morgan from "morgan";

const app = express();
const port = process.env.PORT ||  3000;

app.use(express.json());


const morganFormat = ":method :url :status :response-time ms";

app.use(
  morgan(morganFormat, {
    stream: {
      write: (message) => {
        const logObject = {
          method: message.split(" ")[0],
          url: message.split(" ")[1],
          status: message.split(" ")[2],
          responseTime: message.split(" ")[3],
        };
        logger.info(JSON.stringify(logObject));
      },
    },
  })
);

let teadata = [];
let nextid = 1;

// add a new tea

app.post("/teas", (req, res) => {
  logger.warn("A POST request is made to add a new tea ")
  //we can make this type of message that will help in easy debugging 
  const { name, price } = req.body;
  const newtea = { id: nextid++, name, price };
  teadata.push(newtea);
  res.status(201).send(newtea);
});

// to get all the tea

app.get("/teas", (req, res) => {
  res.status(200).send(teadata);
});

// get a tea with his id

app.get("/teas/:id", (req, res) => {
  const tea = teadata.find((t) => t.id === parseInt(req.params.id));
  if (!tea) {
    return res.status(404).send("tea not found");
  };
  return res.status(200).send(tea);
});

// updation of the tea ; business logic


app.put("/teas/:id", (req, res) => {
  const tea = teadata.find((t) => t.id === parseInt(req.params.id));
  if (!tea) {
    return res.status(404).send("tea not found");
  }
  const { name, price } = req.body 
  tea.name = name;
  tea.price = price;
  return res.status(200).send('updation done'); // fix: use status(200).send(...)
});




/* app.put("/teas/:id", (req, res) => {
  const tea = teadata.find((t) => t.id === parseInt(req.params.id));
  if (!tea) {
    return res.status(404).send("tea not found");
  }

  const { price, name } = req.body;
  tea.name = name;
  tea.price = price;

  res.send(200).send(tea);
}); */

//delete tea

app.delete("/teas/:id", (req, res) => {
  const index = teadata.findIndex((t) => t.id === parseInt(req.params.id));
  if (index === -1) {
      res.status(404).send("enter a valid index");
    }
    teadata.splice(index, 1);
    return res.status(200).send("work done"); 
    
});



app.listen(port, () => {
  console.log(`'server is running at port ${port} .....'`);
});
