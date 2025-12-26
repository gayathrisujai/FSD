const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');

const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static('public'));

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, './public/Images')
    },
    filename: function (req, file, cb) {
      cb(null, `${file.originalname}_${Date.now()+path.extname(file.originalname)}`)
    }
  })
  
const upload = multer({ storage: storage })

app.post('/upload',upload.single('file'), (req, res) => {
    console.log(req.body);
    console.log(req.file);
})

app.listen(4000, () => {
    console.log("server is up on port 4000");

})

