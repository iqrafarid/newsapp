import React, { Component } from "react";

export class About extends Component {
  render() {
    return (
      <div className="container my-4">
        <h1 className="text-center">About Newsly</h1>
        <p className="mt-4">
          Newsly is a news app that shows the latest top headlines from around
          the world. Pick a category from the menu, such as Business, Sports,
          Technology or Health, and scroll down to load more stories.
        </p>
        <p>
          Built with React, Bootstrap and the GNews API. Each card links to the
          original article on the publisher's website.
        </p>
      </div>
    );
  }
}

export default About;
