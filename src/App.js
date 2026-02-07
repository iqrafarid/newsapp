import logo from './logo.svg';
import './App.css';
import Navbar from './component/Navbar';
import React, { Component } from 'react'
import News from './component/News';
import {BrowserRouter as Router , Routes, Route , Link} from "react-router-dom";
import LoadingBar from "react-top-loading-bar"; 
export default class App extends Component {
  apiKey= process.env.REACT_APP_NEWS_API
  state={
    progress:0
  }
  setProgress=(progress)=>{
    this.setState({progress:progress})
  }

  render() {
    return (
      <div>
       
 <Router>
        <Navbar />
         <LoadingBar
         id="top-loading-bar"
        color="#f11946"
        height={3}
        progress={this.state.progress}
        onLoaderFinished={() => this.setProgress(0)}
      />

        <Routes>
          <Route exact path="/" element={<News setProgress={this.setProgress} apiKey={this.apiKey} key="general" pageSize={5} category="general" />} />
          <Route exact path="/general" element={<News setProgress={this.setProgress} apiKey={this.apiKey} key ="general"  pageSize={5} category="general" />} />
          <Route exact path="/business" element={<News setProgress={this.setProgress} apiKey={this.apiKey} key="business" pageSize={5} category="business" />} />
          <Route exact path="/entertainment" element={<News setProgress={this.setProgress} apiKey={this.apiKey} key="entertainment"  pageSize={5} category="entertainment" />} />
          <Route exact path="/health" element={<News setProgress={this.setProgress} apiKey={this.apiKey} key="health"  pageSize={5} category="health" />} />
          <Route exact path="/science" element={<News setProgress={this.setProgress} apiKey={this.apiKey} key="science" pageSize={5} category="science" />} />
          <Route exact path="/sports" element={<News setProgress={this.setProgress} apiKey={this.apiKey} key="sports" pageSize={5} category="sports" />} />
          <Route exact path="/technology" element={<News setProgress={this.setProgress} apiKey={this.apiKey} key="technology" pageSize={5} category="technology" />} />
        </Routes>
      </Router>
 
  



        
      </div>
    )
  }
}
