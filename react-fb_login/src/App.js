import React, {useState} from 'react';
import FacebookLogin from 'react-facebook-login';
import { Card } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import logo from './logo.svg';
import './App.css';

function App() {
  const [loign, setLogin] = useState(false);
  const [data, setData] = useState({});
  const [picture, setPicture] = useState('');

  const responseFacebook = (response) => {
    console.log(response);
    setLogin(true);
    setData(response);
    setPicture(response.picture.data.url);
  };

  return (
    <div className="container">
      <Card style={{width: '880px'}} className="mx-auto mt-5">
        <Card.Header className="pb-4">
          <h1>My React App</h1>
        </Card.Header>
        <Card.Text>
          {!loign && 
            <>
              <h3>Please login using one of the following:</h3>
              {/* Login Form */}
              <LoginForm />
              {/* FB Login Button */}
              <FacebookLogin
                appId="1517532589706683"
                autoLoad={false}
                fields="name,email,picture"
                scope="public_profile,user_friends"
                callback={responseFacebook}
                icon="fa-facebook"
              />
            </>
    }
    {login && <Home fbpic={picture} fbdata={data} />}
        </Card.Text>
      </Card>
    </div>
  );
}
function LoginForm() {
  return (
    <form className='border mt-3 mb-5 p-3 bg-white'>
      <label className='m-2'>Name</label>
      <input type="text" className='form-control' placeholder="Enter your name" />
      <label className='m-2'>Email</label>
      <input type="email" className='form-control' placeholder="Enter your email" />
      <input type="submit" value="Login" className='btn btn-primary' />

    </form>
  )
}

const responseFacebook = (response) => {
  console.log(response);
  setData(response);
  setPicture(response.picture.data.url);  
  if(response.accessToken){
    setLogin(true);
  } else {
    setLogin(false);
  }
}

function Home({fbpic, fbdata}) { 
  return(
    <React.Fragment>
      <img src={fbpic} alt={fbdata.name} />
      <h3 className="d-inline text-success mx-2">
        Welcome back {fbdata.name}!
        </h3>
        <P className="my-5">This is the home page of the app.</P>
        </React.Fragment>
  )      
}
