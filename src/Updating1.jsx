import React, { Component }  from 'react';
import Updating2 from './Updating2';

class Updating1 extends Component {
   
    constructor(props) {
        super(props)
    this.state = {
        name1: "Rony Dasgupta"
    }
    
    }
   
changeState = () => {
    console.log("Button Clicked");
    this.setState = {
        name1 : "Dinesh Ramya"
    }
}


    render() {
        return (
            <div>
                <Updating2 name1 = {this.state.name1}/>
          <button onClick={this.changeState}> Change State </button>
            </div>
        );
    }
}

export default Updating1;