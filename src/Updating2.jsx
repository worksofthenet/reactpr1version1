import React, { Component } from "react";

class Updating2 extends Component {
  constructor(props) {
    super(props);

    this.state = {
      name2: this.props.name1,
    };
  }

  render() {
    return(
    <div>
      <h2> {this.state.name2} </h2>
    </div>)
    ;
  }
}

export default Updating2;
