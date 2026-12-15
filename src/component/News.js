import React, { Component } from "react";
import NewsItem from "./NewsItem";
import Spinner from "./Spinner";
import PropTypes from "prop-types";
import InfiniteScroll from "react-infinite-scroll-component";

export class News extends Component {
  static defaultProps = {
    pageSize: 10,
    category: "general",
  };

  static propTypes = {
    pageSize: PropTypes.number,
    category: PropTypes.string,
  };

  capitalizeFirstLetter = (string) => {
    return string.charAt(0).toUpperCase() + string.slice(1);
  };

  constructor(props) {
    super(props);
    this.state = {
      articles: [],
      loading: false,
      page: 1,
      totalResults: 0,
      error: "",
    };
    document.title = `${this.capitalizeFirstLetter(this.props.category)}-Newsly `;
  }

  buildUrl = (page) => {
    return `https://gnews.io/api/v4/top-headlines?category=${this.props.category}&lang=en&country=us&max=${this.props.pageSize}&page=${page}&apikey=${this.props.apiKey}`;
  };

  async updateNews() {
    this.props.setProgress(10);
    this.setState({ loading: true });
    try {
      this.props.setProgress(30);
      let data = await fetch(this.buildUrl(1));
      this.props.setProgress(60);
      let parseData = await data.json();
      this.props.setProgress(80);
      this.setState({
        articles: parseData.articles || [],
        totalResults: parseData.totalArticles || 0,
        loading: false,
        error: parseData.articles ? "" : "Could not load news right now.",
      });
    } catch (e) {
      this.setState({ loading: false, error: "Could not load news right now." });
    }
    this.props.setProgress(100);
  }

  fetchMoreData = async () => {
    const nextPage = this.state.page + 1;
    try {
      let data = await fetch(this.buildUrl(nextPage));
      let parseData = await data.json();
      this.setState({
        page: nextPage,
        articles: this.state.articles.concat(parseData.articles || []),
        totalResults: parseData.totalArticles || this.state.totalResults,
      });
    } catch (e) {
      this.setState({ error: "Could not load more news." });
    }
  };

  componentDidMount() {
    this.updateNews();
  }

  render() {
    const articles = this.state.articles || [];
    return (
      <>
        <h1 className="text-center">Newsly-Top Headlines</h1>

        {this.state.loading && <Spinner />}

        {this.state.error && (
          <p className="text-center text-danger">{this.state.error}</p>
        )}

        <InfiniteScroll
          dataLength={articles.length}
          next={this.fetchMoreData}
          hasMore={articles.length < this.state.totalResults}
          loader={<Spinner />}
        >
          <div className="container">
            <div className="row">
              {articles.map((element) => {
                return (
                  <div className="col-md-3 mb-4" key={element.url}>
                    <NewsItem
                      title={element.title}
                      description={
                        element.description
                          ? element.description.slice(0, 88)
                          : ""
                      }
                      imageUrl={
                        element.image
                          ? element.image
                          : "https://via.placeholder.com/400x250?text=No+Image"
                      }
                      newsUrl={element.url}
                      author={element.author || "Unknown"}
                      date={element.publishedAt}
                      source={element.source ? element.source.name : ""}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </InfiniteScroll>
      </>
    );
  }
}

export default News;
