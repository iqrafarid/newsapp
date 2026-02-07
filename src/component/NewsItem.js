import React, { Component } from 'react'

export class NewsItem extends Component {

   

  render() {
    let {title , description , imageUrl, newsUrl , author , date, source} = this.props;
    return (

      <div className="container my-3">
      
       <div className="card" >
        <span class="position-absolute top-0  translate-middle badge rounded-pill bg-danger" style={{left:'90%',zIndex:1}}>
    {source}
    <span class="visually-hidden">unread messages</span>
  </span>
  <img src={imageUrl} className="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title">{title} </h5>
    <p className="card-text">{description}...</p>
    <a href={newsUrl} target="_blank" className="btn btn-primary">Read More</a>
     <p className="card-text"><small className="text-body-secondary">by {author} on {new Date(date).toGMTString()}</small></p>
 
    
  </div>
</div>
      </div>
    )
  }
}

export default NewsItem
