import React from 'react';
import Button from '@material-ui/core/Button';

import './Home.css';

const Home = () => {

    const uploadAction = (e) => {
        e.preventDefault();
        var data = new FormData();
        var pdfData = document.querySelector('input[type="file"]').files[0];
        data.append("pdfData", pdfData);
        console.log(pdfData);
        console.log(data);
        
        fetch("http://localhost:8000/inserisci", {
            method: "POST",
            body: data
            }, function (e) {
            alert("Error submitting form!");
        }).then(res=>console.log(res.body));

      }



    return (
      <div className="home">
        <form className="home_form">
          <label className="home_form_label">Cerca una materia</label>
          <input className="home_form_input"></input>
          <button className="home_form_submit" type="submit">
            Vai
          </button>
        </form>
        <form className="home_form" onSubmit={(e)=>uploadAction(e)} method='POST' >
          <label className="home_form_label">Inserisci Appunti</label>
          <input
            name="upload" 
            accept="application/pdf"
            className="home_form_button_upload"
            id="contained-button-file"
            type="file"
          />
          <label htmlFor="contained-button-file">
            <Button variant="contained" color="primary" component="span">
              Upload
            </Button>
          </label>
          <button className="home_form_submit" type="submit">
            Vai
          </button>
        </form>
      </div>
    );
};

export default Home;