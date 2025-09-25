// ======== Module =====
const express = require('express');
const config = require('./config');
const morgan = require('morgan');

// ===== Import Expres =====
const app = express();

// ====== Router =======
const router = require('./routes');

// ======= Morgan =====
const logger = morgan(config.logFormat());

// ======== app Use =======
app.use(express.json());
app.use(logger);
app.use('/api/v1/', router);

//Menjalan Server Ke Local Host
app.listen(config.port(), () => {
  console.log(`Server is Listening on port ${config.port()}`);
});

// app.use((err, req, res, next) => {
//     console.error(err)
//     res.json({message: "Something Wrong"})
// })
