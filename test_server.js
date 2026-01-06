

//Using streams to get form data from html file
//const fs = require('fs');
//const http = require('http')



// using express as a framework
const express = require('express');
const path = require('path');

//parses http POST messages
const bodyParser = require('body-parser')

//application
const app = express();

//port
const port = process.env.PORT || 8080;

//body parser
app.use(bodyParser.urlencoded({ extended: true }));

//This is the submission page
app.get('/', (req, res) => {
	res.sendFile(path.join(__dirname, 'public', 'html_prac_1.html')); 
	
});

//This is what is displayed when the form is submitted
app.post('/submit_link', (req, res) => {
	//shows http headers for who requested page lol
	console.log(req.headers);

	//parses info from form to find link
	const Link = req.body.link;
	console.log(Link);
	res.send('Got it broheim. Your movie should be there shortly.') 
})

app.listen(port) 
