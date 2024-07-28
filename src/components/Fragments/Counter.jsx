// import React from "react";
// class Counter extends React.Component {
//   // eslint-disable-next-line react/require-render-return
//   constructor(props) {
//     //props ini menerima argumen kosong dari product, dan super(props) hanya untuk formalitas aja
//     super(props);
//     this.state = {
//       count: 0,
//     };
//     this.setMystate = () => {
//       this.setState({ count: this.state.count + 1 });
//     };
//     console.log("constructor");
//   }
// componentDidMount(){
//   console.log
// }
//   //   setMystate() {
//   //     this.setState({
//   //       count: this.state.count + 1,
//   //     });
//   //   }
//   //   jika mendefinisikan sebuah funct di luar constructor/ setMystate() di luar constructor
//   // maka cara menggunakan di onclicknya dengan cara "this.setMystate.bind(this)"

//   render() {
//     console.log("render");
//     return (
//       <div className="items-center flex">
//         <h1 className="mr-5">{this.state.count}</h1>
//         <button
//           className="text-white bg-black p-3"
//           onClick={() => this.setMystate()}
//         >
//           +
//         </button>
//       </div>
//     );
//   }
// }
// export default Counter;
import React from "react";

class Counter extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      count: 0,
    };
    this.setMystate = () => {
      this.setState({ count: this.state.count + 1 });
    };
    console.log("constructor");
  }

  componentDidMount() {
    console.log("componentDidMount");
  }

  componentDidUpdate(prevProps, prevState) {
    console.log("componentDidUpdate", prevProps, prevState);
    console.log("Count changed");
    if (prevState.count >= 10) {
      this.setState({ count: 3 });
    }
  }

  render() {
    console.log("render");
    return (
      <div className="items-center flex">
        <h1 className="mr-5">{this.state.count}</h1>
        <button
          className="text-white bg-black p-3"
          onClick={() => this.setMystate()}
        >
          +
        </button>
      </div>
    );
  }
}

export default Counter;
// link terkait
// https://projects.wojtekmaj.pl/react-lifecycle-methods-diagram/
